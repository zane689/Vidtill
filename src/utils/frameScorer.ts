import type { Frame } from '../components/Gallery';

/**
 * 帧评分模块 - 纯函数实现，无外部依赖
 *
 * 提供三种评分维度：
 * - blur:        Laplacian 方差，衡量图像清晰度（高分=清晰）
 * - sharpness:   Sobel 梯度能量均值，衡量边缘/细节密度
 * - novelty:     与邻近帧的 aHash 汉明距离，衡量内容新颖度
 *
 * 最终 score 是三个维度的加权平均（权重归一化后）
 *
 * 用法：
 *   const scored = await rankFrames(frames, {
 *     weights: { sharpness: 2, novelty: 1, blur: 1 },
 *     onProgress: (done, total) => console.log(`${done}/${total}`)
 *   });
 *   const topN = scored.sort((a, b) => b.score - a.score).slice(0, 30);
 */

// ---------- 类型定义

export interface FrameScore {
  /** 0-1 归一化，高=清晰 */
  blur: number;
  /** 0-1 归一化，高=细节丰富 */
  sharpness: number;
  /** 0-1 归一化，高=与邻近帧差异大 */
  novelty: number;
}

export interface ScoredFrame extends Frame {
  scores: FrameScore;
  /** 0-1 加权综合分，高=更值得保留 */
  score: number;
}

export interface ScoreWeights {
  blur?: number;
  sharpness?: number;
  novelty?: number;
}

export interface RankOptions {
  weights?: ScoreWeights;
  /** 缩略图尺寸（正方形）。默认 64，越大越精确但越慢 */
  thumbnailSize?: number;
  /** 新颖度比较窗口（前后各取 N 帧）。默认 5 */
  noveltyWindow?: number;
  onProgress?: (done: number, total: number) => void;
  signal?: AbortSignal;
}

const DEFAULTS = {
  weights: { blur: 1, sharpness: 1, novelty: 1 } as Required<ScoreWeights>,
  thumbnailSize: 64,
  noveltyWindow: 5,
};

// ---------- 主入口

/**
 * 对帧集合打分，返回带 score 的新数组（不修改原数组）
 * 排序按 timestamp 升序，方便 novelty 计算
 */
export async function rankFrames(
  frames: Frame[],
  options: RankOptions = {}
): Promise<ScoredFrame[]> {
  if (frames.length === 0) return [];

  const weights = { ...DEFAULTS.weights, ...options.weights };
  const thumbSize = options.thumbnailSize ?? DEFAULTS.thumbnailSize;
  const noveltyWindow = options.noveltyWindow ?? DEFAULTS.noveltyWindow;
  const { onProgress, signal } = options;

  // 按时间戳排序，确保 novelty 计算正确
  const sorted = [...frames].sort((a, b) => a.timestamp - b.timestamp);

  // Pass 1: 解码 + 计算 blur/sharpness + 计算 aHash
  // 同时收集最大值用于后续归一化
  interface Decoded {
    frame: Frame;
    gray: Uint8ClampedArray;
    width: number;
    height: number;
    hash: bigint;
    blur: number;
    sharpness: number;
  }

  const decoded: Decoded[] = [];
  let maxBlur = 0;
  let maxSharp = 0;

  for (let i = 0; i < sorted.length; i++) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

    const frame = sorted[i];
    try {
      const { gray, width, height } = await decodeToGrayThumb(frame.dataUrl, thumbSize);
      const blur = scoreBlur(gray, width, height);
      const sharpness = scoreSharpness(gray, width, height);
      const hash = computeAHash(gray, width, height);

      decoded.push({ frame, gray, width, height, hash, blur, sharpness });
      if (blur > maxBlur) maxBlur = blur;
      if (sharpness > maxSharp) maxSharp = sharpness;
    } catch (err) {
      // 单帧失败不阻塞整体流程，给最低分
      console.warn(`[frameScorer] Failed to score frame ${frame.id}:`, err);
      decoded.push({
        frame,
        gray: new Uint8ClampedArray(thumbSize * thumbSize),
        width: thumbSize,
        height: thumbSize,
        hash: 0n,
        blur: 0,
        sharpness: 0,
      });
    }

    onProgress?.(i + 1, sorted.length);
    // 每 10 帧让出主线程，避免长任务阻塞 UI
    if ((i + 1) % 10 === 0) await yieldToMain();
  }

  // Pass 2: novelty - 与前后 noveltyWindow 帧比较
  const novelties: number[] = new Array(decoded.length);
  for (let i = 0; i < decoded.length; i++) {
    if (decoded[i].hash === 0n) {
      novelties[i] = 0;
      continue;
    }
    const start = Math.max(0, i - noveltyWindow);
    const end = Math.min(decoded.length - 1, i + noveltyWindow);
    let totalDist = 0;
    let count = 0;
    for (let j = start; j <= end; j++) {
      if (j === i || decoded[j].hash === 0n) continue;
      totalDist += hammingDistance(decoded[i].hash, decoded[j].hash);
      count++;
    }
    // 0 个可比对象 = 唯一，novelty=1
    if (count === 0) {
      novelties[i] = 1;
    } else {
      // 汉明距离 0-64，归一化到 0-1
      novelties[i] = totalDist / count / 64;
    }
  }

  // Pass 3: 归一化 + 加权
  const totalWeight = weights.blur + weights.sharpness + weights.novelty;
  const scored: ScoredFrame[] = decoded.map((d, i) => {
    const blurN = maxBlur > 0 ? d.blur / maxBlur : 0;
    const sharpN = maxSharp > 0 ? d.sharpness / maxSharp : 0;
    const novelty = novelties[i];

    const score = totalWeight > 0
      ? (blurN * weights.blur + sharpN * weights.sharpness + novelty * weights.novelty) / totalWeight
      : 0;

    return {
      ...d.frame,
      scores: { blur: blurN, sharpness: sharpN, novelty },
      score,
    };
  });

  return scored;
}

// ---------- 内部辅助函数（导出以便测试）

/**
 * 把图片 dataUrl 解码并缩放到指定尺寸，输出灰度图
 * 使用 cover 模式保持原始宽高比
 */
export async function decodeToGrayThumb(
  dataUrl: string,
  size: number
): Promise<{ gray: Uint8ClampedArray; width: number; height: number }> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Cannot get 2d context');

  // cover-fit：保持原图比例，填满整个缩略图
  const ratio = Math.max(size / img.width, size / img.height);
  const w = img.width * ratio;
  const h = img.height * ratio;
  const x = (size - w) / 2;
  const y = (size - h) / 2;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, x, y, w, h);

  const imgData = ctx.getImageData(0, 0, size, size);
  const data = imgData.data;
  const gray = new Uint8ClampedArray(size * size);
  // Rec. 601 luma
  for (let i = 0, j = 0; i < gray.length; i++, j += 4) {
    gray[i] = (data[j] * 299 + data[j + 1] * 587 + data[j + 2] * 114) / 1000;
  }
  return { gray, width: size, height: size };
}

/**
 * Laplacian 方差
 * kernel: [0,1,0; 1,-4,1; 0,1,0]
 * 返回值越高 = 边缘越多 = 越清晰
 */
export function scoreBlur(gray: Uint8ClampedArray, w: number, h: number): number {
  if (w < 3 || h < 3) return 0;
  let sum = 0;
  let sumSq = 0;
  let n = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const v = -4 * gray[i]
        + gray[i - 1] + gray[i + 1]
        + gray[i - w] + gray[i + w];
      sum += v;
      sumSq += v * v;
      n++;
    }
  }
  if (n === 0) return 0;
  const mean = sum / n;
  // 方差
  return sumSq / n - mean * mean;
}

/**
 * Sobel 梯度能量均值
 * 返回值越高 = 细节/纹理越丰富
 */
export function scoreSharpness(gray: Uint8ClampedArray, w: number, h: number): number {
  if (w < 3 || h < 3) return 0;
  let total = 0;
  let n = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = -gray[i - w - 1] + gray[i - w + 1]
               - 2 * gray[i - 1] + 2 * gray[i + 1]
               - gray[i + w - 1] + gray[i + w + 1];
      const gy = -gray[i - w - 1] - 2 * gray[i - w] - gray[i - w + 1]
               + gray[i + w - 1] + 2 * gray[i + w] + gray[i + w + 1];
      total += Math.sqrt(gx * gx + gy * gy);
      n++;
    }
  }
  return n === 0 ? 0 : total / n;
}

/**
 * aHash (Average Hash) - 8x8 = 64 bit 感知哈希
 * 步骤：缩小到 8x8 → 计算平均灰度 → 高于均值=1，否则=0
 * 用于快速比较两帧的视觉相似度
 */
export function computeAHash(gray: Uint8ClampedArray, w: number, h: number): bigint {
  const S = 8;
  const blockW = w / S;
  const blockH = h / S;
  const pixels = new Uint8ClampedArray(S * S);
  let total = 0;

  for (let by = 0; by < S; by++) {
    for (let bx = 0; bx < S; bx++) {
      const x0 = Math.floor(bx * blockW);
      const x1 = Math.max(x0 + 1, Math.floor((bx + 1) * blockW));
      const y0 = Math.floor(by * blockH);
      const y1 = Math.max(y0 + 1, Math.floor((by + 1) * blockH));
      let sum = 0;
      let count = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          sum += gray[y * w + x];
          count++;
        }
      }
      const v = count > 0 ? sum / count : 0;
      pixels[by * S + bx] = v;
      total += v;
    }
  }

  const avg = total / (S * S);
  let hash = 0n;
  for (let i = 0; i < S * S; i++) {
    if (pixels[i] >= avg) hash |= 1n << BigInt(i);
  }
  return hash;
}

/**
 * 大整数 popcount（汉明距离）
 */
export function hammingDistance(a: bigint, b: bigint): number {
  let v = a ^ b;
  let count = 0;
  while (v !== 0n) {
    if ((v & 1n) === 1n) count++;
    v >>= 1n;
  }
  return count;
}

// ---------- 内部工具

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed: ' + src.slice(0, 50)));
    img.src = src;
  });
}

/**
 * 让出主线程，避免长任务
 */
async function yieldToMain(): Promise<void> {
  // 现代浏览器： scheduler.yield()
  const scheduler = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (scheduler?.yield) {
    try { await scheduler.yield(); return; } catch { /* fallback */ }
  }
  // 降级：setTimeout 0
  await new Promise<void>((r) => setTimeout(r, 0));
}