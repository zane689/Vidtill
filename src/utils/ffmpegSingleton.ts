import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';
// Vite ?url 后缀：返回资源解析后的 URL（绕过 new URL('./worker.js') 在 bundled 环境失效的问题）
import ffmpegWorkerURL from '@ffmpeg/ffmpeg/worker?url';

/**
 * FFmpeg.wasm 单例加载器
 *
 * - 第一次调用 getFFmpeg 时加载 core 0.12.6（~30MB）
 * - 后续调用直接复用已加载实例
 * - 若浏览器无 SharedArrayBuffer（COOP/COEP 未正确配置）会抛错
 *
 * 注意：必须显式提供 workerURL，否则 @ffmpeg/ffmpeg 默认用
 *   new Worker(new URL('./worker.js', import.meta.url))
 * 在 Vite/Webpack 打包后这个 URL 解析不到本地 worker.js 文件，load() 会失败。
 */

// 必须用 ESM 版本：UMD 打包在 module worker 里无法用 dynamic import（无 default export）
// @ffmpeg/ffmpeg 的 worker fallback 逻辑只在没传 coreURL 时才切到 ESM
const FFMPEG_CORE_BASE = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';

let instance: FFmpeg | null = null;
let loadingPromise: Promise<FFmpeg> | null = null;

export type FfmpegLogHandler = (msg: string) => void;
export type FfmpegProgressHandler = (progress: number) => void;

/**
 * 获取已加载或加载中的 FFmpeg 实例
 * 并发调用会共享同一个 Promise，避免重复加载
 *
 * 失败后会清除 loadingPromise，下次调用会重试
 */
export async function getFFmpeg(
  onLog?: FfmpegLogHandler
): Promise<FFmpeg> {
  if (instance) {
    if (onLog) {
      instance.on('log', ({ message }) => onLog(message));
    }
    return instance;
  }

  if (loadingPromise) return loadingPromise;

  if (typeof SharedArrayBuffer === 'undefined') {
    throw new Error(
      'SharedArrayBuffer is not available. FFmpeg.wasm requires COOP/COEP headers.'
    );
  }

  loadingPromise = (async () => {
    const ffmpeg = new FFmpeg();

    if (onLog) {
      ffmpeg.on('log', ({ message }) => onLog(message));
    }

    try {
      const [coreURL, wasmURL] = await Promise.all([
        toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.js`, 'text/javascript'),
        toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.wasm`, 'application/wasm'),
      ]);

      // 显式提供 workerURL（@ffmpeg/ffmpeg 0.12.x 的内部默认 URL 在 bundled 环境失效）
      // 同样的 worker 同时被用于 classWorker
      await ffmpeg.load({
        coreURL,
        wasmURL,
        workerURL: ffmpegWorkerURL,
        classWorkerURL: ffmpegWorkerURL,
      });

      instance = ffmpeg;
      return ffmpeg;
    } catch (err) {
      // 提取尽可能详细的错误信息
      const details = extractErrorDetails(err);
      console.error('[FFmpeg] Load failed:', err, '\nDetails:', details);
      throw new Error(`FFmpeg load failed: ${details}`);
    } finally {
      loadingPromise = null;
    }
  })();

  return loadingPromise;
}

/** 获取已加载的实例（不触发加载） */
export function getFFmpegIfLoaded(): FFmpeg | null {
  return instance;
}

/** 重置单例（测试用，正常流程不需要） */
export function _resetFFmpegSingleton(): void {
  if (instance) {
    try { instance.terminate(); } catch { /* ignore */ }
  }
  instance = null;
  loadingPromise = null;
}

/**
 * 从任意错误对象提取可读信息
 * Worker 抛错常常是 EventError 或 DOMException，message 字段为空
 */
function extractErrorDetails(err: unknown): string {
  if (err == null) return 'unknown error (null)';
  if (typeof err === 'string') return err;

  if (err instanceof Error) {
    const parts: string[] = [];
    if (err.name) parts.push(`[${err.name}]`);
    if (err.message) parts.push(err.message);
    if (err.stack) {
      // 取 stack 第一行
      const firstStack = err.stack.split('\n')[0];
      if (firstStack) parts.push(`at ${firstStack.trim()}`);
    }
    return parts.join(' ') || 'Error with empty message';
  }

  // DOMException / EventError 等
  if (typeof err === 'object') {
    const e = err as Record<string, unknown>;
    const name = String(e.name || 'UnknownError');
    const message = String(e.message || '(no message)');
    return `${name}: ${message}`;
  }

  return String(err);
}