import type { Frame } from '../components/Gallery';

/**
 * 智能裁剪工具
 *
 * 1) skinToneAnchor - 基于 RGB 启发式的「类皮肤」色块中心点估算
 *    作为 v1 的 face anchor 代理（无模型、零依赖、运行快）
 *    命中规则参考 peer-reviewed 肤色启发式：
 *      R>95, G>40, B>20, max-min>15, |R-G|>15, R>G, R>B
 *    升级路径（注释中）：未来可接 MediaPipe Face Detection（~3MB wasm）
 *
 * 2) computeCropRect - 给定原图尺寸 + 目标比例 + 锚点，输出裁剪矩形
 *    - 原图比例 > 目标比例 → 横向裁剪，保留全部高度
 *    - 原图比例 < 目标比例 → 纵向裁剪，保留全部宽度
 *    - 锚点决定裁剪的中心偏移
 *
 * 3) cropFrameOnCanvas - 在 canvas 上执行裁剪并返回新 dataUrl
 *    支持可选缩放（用于输出固定宽度）
 */

export type AnchorMode = 'center' | 'top' | 'bottom' | 'face';

export type AspectPreset =
  | '1:1'
  | '4:5'
  | '9:16'
  | '16:9'
  | '3:4'
  | '2:3'
  | '3:2'
  | '4:3'
  | '21:9';

export const ASPECT_PRESETS: Record<AspectPreset, { w: number; h: number; label: string; emoji: string }> = {
  '1:1':  { w: 1, h: 1,  label: '1:1',  emoji: '◻️' },   // Instagram square
  '4:5':  { w: 4, h: 5,  label: '4:5',  emoji: '▯' },     // Instagram portrait
  '9:16': { w: 9, h: 16, label: '9:16', emoji: '▮' },     // TikTok / Reels / Shorts
  '16:9': { w: 16, h: 9, label: '16:9', emoji: '▭' },    // YouTube
  '3:4':  { w: 3, h: 4,  label: '3:4',  emoji: '▯' },     // Pinterest
  '2:3':  { w: 2, h: 3,  label: '2:3',  emoji: '▯' },     // Classic photo
  '3:2':  { w: 3, h: 2,  label: '3:2',  emoji: '▭' },     // DSLR
  '4:3':  { w: 4, h: 3,  label: '4:3',  emoji: '▭' },     // Classic TV
  '21:9': { w: 21, h: 9, label: '21:9', emoji: '▭' },    // Cinema
};

export interface CropConfig {
  /** 目标宽高比 preset 或自定义 */
  aspectPreset: AspectPreset;
  /** 自定义比例（仅当 aspectPreset 是自定义时使用） */
  customW?: number;
  customH?: number;
  /** 锚点模式 */
  anchor: AnchorMode;
  /** 输出宽度（像素）。0 表示保持原图宽度 */
  outputWidth: number;
  /** JPEG/WebP 质量 0-1 */
  quality: number;
  /** 输出格式 */
  format: 'png' | 'jpeg' | 'webp';
}

export const DEFAULT_CROP_CONFIG: CropConfig = {
  aspectPreset: '1:1',
  anchor: 'center',
  outputWidth: 1080,
  quality: 0.92,
  format: 'jpeg',
};

export interface Anchor {
  /** 0-1 归一化坐标 */
  x: number;
  y: number;
  /** 是否检测到锚点（face 模式下未命中会 fallback 到中心） */
  detected: boolean;
}

// ---------- 锚点检测

/**
 * 皮肤色像素加权中心（face 锚点代理）
 * 算法：缩放到 64x64 → 逐像素肤色判定 → 加权平均 → 归一化到 [0,1]
 */
export async function skinToneAnchor(
  dataUrl: string,
  thumbSize = 64
): Promise<Anchor> {
  const { data, width, height } = await decodeToRgbThumb(dataUrl, thumbSize);

  let sumX = 0;
  let sumY = 0;
  let count = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (isSkinTone(r, g, b)) {
        // 距离图像中心越远的权重稍高（更聚焦于局部主体）
        const dx = x - width / 2;
        const dy = y - height / 2;
        const w = 1 + (dx * dx + dy * dy) / (width * width);
        sumX += x * w;
        sumY += y * w;
        count += w;
      }
    }
  }

  if (count === 0) {
    return { x: 0.5, y: 0.5, detected: false };
  }

  return {
    x: sumX / count / width,
    y: sumY / count / height,
    detected: true,
  };
}

/** 经典肤色启发式（RGB） */
function isSkinTone(r: number, g: number, b: number): boolean {
  return (
    r > 95 &&
    g > 40 &&
    b > 20 &&
    Math.max(r, g, b) - Math.min(r, g, b) > 15 &&
    Math.abs(r - g) > 15 &&
    r > g &&
    r > b
  );
}

// ---------- 裁剪矩形

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function computeCropRect(
  frameW: number,
  frameH: number,
  targetW: number,
  targetH: number,
  anchor: { x: number; y: number }
): CropRect {
  if (targetW <= 0 || targetH <= 0) {
    throw new Error('Invalid target ratio');
  }
  const sourceRatio = frameW / frameH;
  const targetRatio = targetW / targetH;

  let cropW: number;
  let cropH: number;
  if (sourceRatio > targetRatio) {
    // 源图更宽 → 横向裁剪
    cropH = frameH;
    cropW = Math.max(2, Math.round(frameH * targetRatio));
  } else {
    // 源图更高 → 纵向裁剪
    cropW = frameW;
    cropH = Math.max(2, Math.round(frameW / targetRatio));
  }
  // 保证偶数（视频/编码常用）
  if (cropW % 2 !== 0) cropW -= 1;
  if (cropH % 2 !== 0) cropH -= 1;

  // 基于锚点定位
  const centerX = anchor.x * frameW;
  const centerY = anchor.y * frameH;
  let cropX = Math.round(centerX - cropW / 2);
  let cropY = Math.round(centerY - cropH / 2);
  cropX = Math.max(0, Math.min(frameW - cropW, cropX));
  cropY = Math.max(0, Math.min(frameH - cropH, cropY));

  return { x: cropX, y: cropY, w: cropW, h: cropH };
}

// ---------- 锚点模式 → Anchor

export async function resolveAnchor(
  mode: AnchorMode,
  frame: Frame
): Promise<Anchor> {
  switch (mode) {
    case 'center':
      return { x: 0.5, y: 0.5, detected: true };
    case 'top':
      return { x: 0.5, y: 0.3, detected: true };
    case 'bottom':
      return { x: 0.5, y: 0.7, detected: true };
    case 'face':
      try {
        return await skinToneAnchor(frame.dataUrl);
      } catch {
        return { x: 0.5, y: 0.5, detected: false };
      }
  }
}

// ---------- Canvas 裁剪

export interface CroppedFrame {
  /** 原 id */
  id: string;
  /** 原时间戳 */
  timestamp: number;
  /** 裁剪后的 dataUrl */
  dataUrl: string;
  /** 裁剪后尺寸 */
  width: number;
  height: number;
}

/**
 * 单帧裁剪
 */
export async function cropFrame(
  frame: Frame,
  crop: CropRect,
  outputWidth: number,
  format: 'png' | 'jpeg' | 'webp',
  quality: number
): Promise<CroppedFrame> {
  const img = await loadImage(frame.dataUrl);
  const canvas = document.createElement('canvas');
  const scale = outputWidth > 0 ? outputWidth / crop.w : 1;
  canvas.width = Math.max(1, Math.round(crop.w * scale));
  canvas.height = Math.max(1, Math.round(crop.h * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context failed');

  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(
    img,
    crop.x, crop.y, crop.w, crop.h,
    0, 0, canvas.width, canvas.height
  );

  const mimeType = format === 'png' ? 'image/png' : `image/${format}`;
  const dataUrl = canvas.toDataURL(mimeType, quality);

  return {
    id: frame.id,
    timestamp: frame.timestamp,
    dataUrl,
    width: canvas.width,
    height: canvas.height,
  };
}

// ---------- 内部辅助

async function decodeToRgbThumb(
  dataUrl: string,
  size: number
): Promise<{ data: Uint8ClampedArray; width: number; height: number }> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas context failed');

  // cover-fit
  const ratio = Math.max(size / img.width, size / img.height);
  const w = img.width * ratio;
  const h = img.height * ratio;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);

  const imgData = ctx.getImageData(0, 0, size, size);
  // 提取 RGB
  const src = imgData.data;
  const rgb = new Uint8ClampedArray(size * size * 3);
  for (let i = 0, j = 0; i < rgb.length; i += 3, j += 4) {
    rgb[i] = src[j];
    rgb[i + 1] = src[j + 1];
    rgb[i + 2] = src[j + 2];
  }
  return { data: rgb, width: size, height: size };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}