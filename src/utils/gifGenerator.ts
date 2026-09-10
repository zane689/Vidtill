import type { FFmpeg } from '@ffmpeg/ffmpeg';
import { getFFmpeg, type FfmpegProgressHandler } from './ffmpegSingleton';
import type { Frame } from '../components/Gallery';

/**
 * GIF / 动画 WebP 编码器（基于 FFmpeg.wasm）
 *
 * 流程：
 * 1. 把所有帧的 dataUrl 转成 PNG bytes，写入 MEMFS
 * 2. 调 ffmpeg.exec 把序列帧编码成 GIF（palettegen+paletteuse 高质量）或 WebP
 * 3. 读出输出，包装成 Blob 返回
 * 4. 清理 MEMFS（避免大文件堆积）
 */

export type AnimationFormat = 'gif' | 'webp';

export interface AnimationConfig {
  format: AnimationFormat;
  /** 输出帧率 8-30 */
  fps: number;
  /** 输出宽度 px（高度等比缩放） */
  width: number;
  /** GIF/WebP 质量 1-100（仅 WebP） */
  quality: number;
  /** 是否无限循环（仅 GIF/WebP 动画） */
  loop: boolean;
  /** 编码日志回调（用于调试） */
  onLog?: (msg: string) => void;
  /** 编码进度回调 0-1 */
  onProgress?: FfmpegProgressHandler;
}

export interface AnimationResult {
  blob: Blob;
  mimeType: string;
  fileName: string;
  width: number;
  height: number;
  frameCount: number;
  durationMs: number;
  fileSizeMB: number;
}

const DEFAULT_CONFIG: AnimationConfig = {
  format: 'gif',
  fps: 12,
  width: 480,
  quality: 75,
  loop: true,
};

/**
 * 把帧序列编码成 GIF 或动画 WebP
 */
export async function encodeAnimation(
  frames: Frame[],
  videoFileName: string,
  config: Partial<AnimationConfig> = {}
): Promise<AnimationResult> {
  if (frames.length === 0) {
    throw new Error('No frames to encode');
  }

  const cfg: AnimationConfig = { ...DEFAULT_CONFIG, ...config };
  // 按时间戳排序
  const sorted = [...frames].sort((a, b) => a.timestamp - b.timestamp);
  if (sorted.length < 2) {
    throw new Error('At least 2 frames are required for animation');
  }

  // 加载 FFmpeg
  const ffmpeg = await getFFmpeg(cfg.onLog);

  // 进度监听（每次执行前重置）
  let progressHandler: ((p: { progress: number; time: number }) => void) | null = null;
  if (cfg.onProgress) {
    progressHandler = ({ progress }) => {
      cfg.onProgress!(Math.max(0, Math.min(1, progress)));
    };
    ffmpeg.on('progress', progressHandler);
  }

  try {
    // 1. 写入所有帧到 MEMFS
    for (let i = 0; i < sorted.length; i++) {
      const bytes = dataUrlToBytes(sorted[i].dataUrl);
      const name = `frame_${String(i).padStart(4, '0')}.png`;
      await ffmpeg.writeFile(name, bytes);
    }

    // 2. 计算输出高度
    const firstImg = await loadImage(sorted[0].dataUrl);
    const outputHeight = Math.max(
      2,
      Math.round((cfg.width * firstImg.height) / firstImg.width / 2) * 2
    );

    // 3. 构造命令
    const inputPattern = 'frame_%04d.png';
    const outputName = cfg.format === 'gif' ? 'out.gif' : 'out.webp';
    const cmd = buildCommand(cfg, inputPattern, outputName, outputHeight);

    // 4. 执行编码
    cfg.onProgress?.(0);
    const code = await ffmpeg.exec(cmd);
    if (code !== 0) {
      throw new Error(`FFmpeg exited with code ${code}`);
    }

    // 5. 读取输出
    const data = await ffmpeg.readFile(outputName);
    const rawBytes = data instanceof Uint8Array ? data : new TextEncoder().encode(String(data));
    // FFmpeg.wasm 返回的 buffer 可能是 SharedArrayBuffer-backed，复制一份确保是普通 ArrayBuffer
    const safeBytes = new Uint8Array(rawBytes.byteLength);
    safeBytes.set(rawBytes);
    const mimeType = cfg.format === 'gif' ? 'image/gif' : 'image/webp';
    const blob = new Blob([safeBytes], { type: mimeType });

    // 6. 清理 MEMFS（避免下次调用累积）
    await cleanup(ffmpeg, sorted.length, cfg.format);

    const cleanName = videoFileName.replace(/\.[^/.]+$/, '') || 'video';
    const ext = cfg.format;
    const fileName = `${cleanName}_${sorted.length}frames_${cfg.fps}fps.${ext}`;
    const durationMs = ((sorted.length - 1) / cfg.fps) * 1000;

    return {
      blob,
      mimeType,
      fileName,
      width: cfg.width,
      height: outputHeight,
      frameCount: sorted.length,
      durationMs,
      fileSizeMB: blob.size / 1024 / 1024,
    };
  } finally {
    if (progressHandler) {
      // 移除监听
      try { ffmpeg.off('progress', progressHandler); } catch { /* ignore */ }
    }
  }
}

function buildCommand(
  cfg: AnimationConfig,
  inputPattern: string,
  outputName: string,
  outputHeight: number
): string[] {
  if (cfg.format === 'gif') {
    // 使用 palettegen + paletteuse 高质量调色板，输出 256 色调色板
    return [
      '-framerate', String(cfg.fps),
      '-i', inputPattern,
      '-vf', `fps=${cfg.fps},scale=${cfg.width}:${outputHeight}:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=5`,
      '-loop', cfg.loop ? '0' : '-1',
      '-y', outputName,
    ];
  } else {
    // 动画 WebP：libwebp 编码器
    return [
      '-framerate', String(cfg.fps),
      '-i', inputPattern,
      '-c:v', 'libwebp',
      '-lossless', '0',
      '-q:v', String(cfg.quality),
      '-loop', cfg.loop ? '0' : '-1',
      '-preset', 'default',
      '-an',
      '-vsync', '0',
      '-y', outputName,
    ];
  }
}

/** 清理 MEMFS 中本次产生的所有文件 */
async function cleanup(ffmpeg: FFmpeg, frameCount: number, format: AnimationFormat): Promise<void> {
  try {
    for (let i = 0; i < frameCount; i++) {
      const name = `frame_${String(i).padStart(4, '0')}.png`;
      try { await ffmpeg.deleteFile(name); } catch { /* ignore */ }
    }
    const out = format === 'gif' ? 'out.gif' : 'out.webp';
    try { await ffmpeg.deleteFile(out); } catch { /* ignore */ }
  } catch {
    // 清理失败不影响主流程
  }
}

/** 触发下载 */
export function downloadAnimation(result: AnimationResult): void {
  const url = URL.createObjectURL(result.blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = result.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // 给浏览器一点时间真正开始下载再释放 URL
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- 内部辅助

function dataUrlToBytes(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) throw new Error('Invalid dataUrl');
  const base64 = dataUrl.slice(commaIdx + 1);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}