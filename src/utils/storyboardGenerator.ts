import type { Frame } from '../components/Gallery';

/**
 * 故事板（Contact Sheet）生成器
 *
 * 把 N 帧拼成 N/M 列网格的大图，每格右下角显示时间戳，
 * 可选头部标题（视频名）。单张 JPEG 输出，目标文件大小可控。
 *
 * 设计目标：摄影师/剪辑师交付物、可直接分享的「看一眼全片」图。
 */

export interface StoryboardConfig {
  /** 列数（3-8）。实际渲染时若帧数 < columns，自动缩减 */
  columns: number;
  /** 单元格间距 px */
  cellGap: number;
  /** 外边距 px */
  padding: number;
  /** 背景色 */
  backgroundColor: string;
  /** 显示标题头部 */
  showHeader: boolean;
  /** 自定义标题文字（默认用视频文件名去掉后缀） */
  headerText?: string;
  /** 显示时间戳标签 */
  showTimestamp: boolean;
  /** 时间戳格式 */
  timestampFormat: 'mm:ss' | 'mm:ss.fff' | 's';
  /** 时间戳/标题文字颜色 */
  labelColor: string;
  /** 输出 JPEG 质量 0-1 */
  quality: number;
  /** 目标最大文件大小 MB（超过会自动降质压缩） */
  maxFileSizeMB: number;
}

export interface StoryboardResult {
  dataUrl: string;
  width: number;
  height: number;
  fileName: string;
  columns: number;
  rows: number;
  frameCount: number;
}

export const DEFAULT_STORYBOARD_CONFIG: StoryboardConfig = {
  columns: 5,
  cellGap: 8,
  padding: 24,
  backgroundColor: '#0f0f17',
  showHeader: true,
  showTimestamp: true,
  timestampFormat: 'mm:ss',
  labelColor: '#ffffff',
  quality: 0.92,
  maxFileSizeMB: 10,
};

/** 故事板画布目标宽度 px（按 16:9 列适配，5 列 ≈ 1500-1600） */
const TARGET_WIDTH = 1600;
/** 单格 16:9 */
const CELL_ASPECT_W = 16;
const CELL_ASPECT_H = 9;
/** 头部高度 px */
const HEADER_HEIGHT = 56;
/** 时间戳标签高度 px */
const LABEL_HEIGHT = 22;
/** 字体栈 */
const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

// ---------- 主入口

export async function generateStoryboard(
  frames: Frame[],
  videoFileName: string,
  config: Partial<StoryboardConfig> = {}
): Promise<StoryboardResult> {
  if (frames.length === 0) {
    throw new Error('No frames provided for storyboard');
  }

  const cfg: StoryboardConfig = { ...DEFAULT_STORYBOARD_CONFIG, ...config };

  // 1. 加载所有图片（并行）
  const images = await Promise.all(frames.map((f) => loadImage(f.dataUrl)));

  // 2. 布局计算
  const N = frames.length;
  const cols = Math.min(cfg.columns, N);
  const rows = Math.ceil(N / cols);

  const gapTotal = (cols - 1) * cfg.cellGap;
  const cellWidth = Math.floor((TARGET_WIDTH - cfg.padding * 2 - gapTotal) / cols);
  const cellHeight = Math.floor((cellWidth * CELL_ASPECT_H) / CELL_ASPECT_W);
  const cellTotalHeight = cellHeight + (cfg.showTimestamp ? LABEL_HEIGHT : 0);

  const totalWidth = TARGET_WIDTH;
  let totalHeight = cfg.padding * 2;
  if (cfg.showHeader) totalHeight += HEADER_HEIGHT;
  totalHeight += rows * cellTotalHeight + (rows - 1) * cfg.cellGap;

  // 3. 创建画布
  const canvas = document.createElement('canvas');
  canvas.width = totalWidth;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to get 2d context');

  // 4. 背景
  ctx.fillStyle = cfg.backgroundColor;
  ctx.fillRect(0, 0, totalWidth, totalHeight);

  // 5. 头部
  let yCursor = cfg.padding;
  if (cfg.showHeader) {
    const title = cfg.headerText ?? videoFileName.replace(/\.[^/.]+$/, '');
    ctx.fillStyle = cfg.labelColor;
    ctx.font = `600 20px ${FONT_STACK}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(truncateText(ctx, title, totalWidth - cfg.padding * 2), cfg.padding, yCursor + HEADER_HEIGHT / 2);

    // 分隔线
    ctx.strokeStyle = withAlpha(cfg.labelColor, 0.15);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cfg.padding, yCursor + HEADER_HEIGHT);
    ctx.lineTo(totalWidth - cfg.padding, yCursor + HEADER_HEIGHT);
    ctx.stroke();

    yCursor += HEADER_HEIGHT;
  }

  // 6. 绘制每个 cell
  for (let i = 0; i < N; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const x = cfg.padding + col * (cellWidth + cfg.cellGap);
    const y = yCursor + row * (cellTotalHeight + cfg.cellGap);

    // cover-fit 缩放
    const img = images[i];
    const ratio = Math.max(cellWidth / img.width, cellHeight / img.height);
    const w = img.width * ratio;
    const h = img.height * ratio;
    const cx = x + (cellWidth - w) / 2;
    const cy = y + (cellHeight - h) / 2;
    ctx.drawImage(img, cx, cy, w, h);

    // 时间戳标签
    if (cfg.showTimestamp) {
      const tsText = formatTimestamp(frames[i].timestamp, cfg.timestampFormat);
      const labelY = y + cellHeight + LABEL_HEIGHT - 4;

      // 半透明背景条
      ctx.fillStyle = withAlpha(cfg.labelColor, 0.08);
      ctx.fillRect(x, y + cellHeight, cellWidth, LABEL_HEIGHT);

      // 序号
      ctx.fillStyle = withAlpha(cfg.labelColor, 0.5);
      ctx.font = `500 11px ${FONT_STACK}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`#${i + 1}`, x + 6, labelY);

      // 时间码
      ctx.fillStyle = cfg.labelColor;
      ctx.font = `600 12px ${FONT_STACK}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(tsText, x + cellWidth - 6, labelY);
    }
  }

  // 7. 压缩到目标大小
  const dataUrl = await compressImage(canvas, cfg.maxFileSizeMB, cfg.quality);

  const cleanName = videoFileName.replace(/\.[^/.]+$/, '') || 'video';
  const fileName = `${cleanName}_storyboard_${N}frames_${Date.now()}.jpg`;

  return {
    dataUrl,
    width: totalWidth,
    height: totalHeight,
    fileName,
    columns: cols,
    rows,
    frameCount: N,
  };
}

// ---------- 辅助

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}

/** 时间戳 → 字符串 */
export function formatTimestamp(ms: number, format: 'mm:ss' | 'mm:ss.fff' | 's'): string {
  const totalMs = Math.max(0, Math.floor(ms));
  const totalSeconds = Math.floor(totalMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  switch (format) {
    case 's':
      return `${(totalMs / 1000).toFixed(1)}s`;
    case 'mm:ss.fff':
      return `${pad2(minutes)}:${pad2(seconds)}.${pad3(totalMs % 1000)}`;
    case 'mm:ss':
    default:
      return `${pad2(minutes)}:${pad2(seconds)}`;
  }
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}
function pad3(n: number): string {
  return n < 10 ? `00${n}` : n < 100 ? `0${n}` : String(n);
}

/** 截断超长文本以免溢出 */
function truncateText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(text.slice(0, mid) + '…').width <= maxWidth) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return text.slice(0, lo) + '…';
}

/** 把颜色按 alpha 混合（接受 #rrggbb 或 #rgb 或 rgba(...)） */
function withAlpha(color: string, alpha: number): string {
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const full =
      hex.length === 3
        ? hex.split('').map((c) => c + c).join('')
        : hex.padEnd(6, '0').slice(0, 6);
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
  }
  if (color.startsWith('rgba(')) {
    return color.replace(/,\s*[\d.]+\)$/, `, ${alpha})`);
  }
  return color;
}

/** 压缩到目标 MB */
async function compressImage(
  canvas: HTMLCanvasElement,
  maxFileSizeMB: number,
  initialQuality: number
): Promise<string> {
  let quality = initialQuality;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  let fileSizeMB = (dataUrl.length * 3) / 4 / 1024 / 1024;

  while (fileSizeMB > maxFileSizeMB && quality > 0.3) {
    quality -= 0.05;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
    fileSizeMB = (dataUrl.length * 3) / 4 / 1024 / 1024;
  }

  return dataUrl;
}

/** 触发下载 */
export function downloadStoryboard(result: StoryboardResult): void {
  const link = document.createElement('a');
  link.href = result.dataUrl;
  link.download = result.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}