import { useEffect, useRef, useState } from 'react';
import { Film, X, Loader2, AlertCircle, Download, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { Portal } from './Portal';
import { useLanguage } from '../i18n/LanguageContext';
import {
  encodeAnimation,
  downloadAnimation,
  type AnimationConfig,
  type AnimationResult,
  type AnimationFormat,
} from '../utils/gifGenerator';
import { getFFmpeg, getFFmpegIfLoaded } from '../utils/ffmpegSingleton';
import type { Frame } from './Gallery';

interface GifDialogProps {
  isOpen: boolean;
  onClose: () => void;
  frames: Frame[];
  videoFileName: string;
}

const FPS_OPTIONS = [8, 12, 15, 20, 24, 30];
const WIDTH_OPTIONS = [240, 360, 480, 720];

export function GifDialog({ isOpen, onClose, frames, videoFileName }: GifDialogProps) {
  const { t } = useLanguage();
  const [config, setConfig] = useState<AnimationConfig>({
    format: 'gif',
    fps: 12,
    width: 480,
    quality: 75,
    loop: true,
  });
  const [isEncoding, setIsEncoding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnimationResult | null>(null);
  // 轮询 singleton 状态（App.tsx 在挂载时已预热）
  const [ffmpegReady, setFfmpegReady] = useState<boolean>(() => getFFmpegIfLoaded() !== null);
  const pollRef = useRef<number | null>(null);

  // 重置 + 启动轮询
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setProgress(0);
      setResult(null);
      // 立即同步一次
      setFfmpegReady(getFFmpegIfLoaded() !== null);
      // 轮询 singleton 状态直到 ready
      if (pollRef.current) window.clearInterval(pollRef.current);
      pollRef.current = window.setInterval(() => {
        if (getFFmpegIfLoaded() !== null) {
          setFfmpegReady(true);
          if (pollRef.current) {
            window.clearInterval(pollRef.current);
            pollRef.current = null;
          }
        }
      }, 500);

      // 兜底：如果 App.tsx 预热没启动（比如 SharedArrayBuffer 缺失），这里补一次
      if (getFFmpegIfLoaded() === null) {
        getFFmpeg()
          .then(() => setFfmpegReady(true))
          .catch((e) => {
            console.error('[GifDialog] FFmpeg load failed:', e);
            setError(e instanceof Error ? e.message : 'FFmpeg load failed');
          });
      }
    }
    return () => {
      if (pollRef.current) {
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, [isOpen]);

  const update = <K extends keyof AnimationConfig>(k: K, v: AnimationConfig[K]) => {
    setConfig((prev) => ({ ...prev, [k]: v }));
  };

  const handleEncode = async () => {
    if (frames.length < 2) return;
    setIsEncoding(true);
    setError(null);
    setProgress(0);
    try {
      const res = await encodeAnimation(frames, videoFileName, {
        ...config,
        onProgress: (p) => setProgress(p),
      });
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Encoding failed');
    } finally {
      setIsEncoding(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    downloadAnimation(result);
    onClose();
  };

  if (!isOpen) return null;

  const canEncode = frames.length >= 2 && ffmpegReady && !isEncoding;
  const estimatedDurationMs = frames.length > 0 ? ((frames.length - 1) / config.fps) * 1000 : 0;

  return (
    <Portal>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
        <div className="relative w-full max-w-xl max-h-[90vh] bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Film className="w-5 h-5 text-amber-400" />
              {t('animation.title')}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-zinc-400" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-5">
            <p className="text-sm text-zinc-400">
              {t('animation.subtitle')} ({frames.length} {t('gallery.frames')})
            </p>

            {/* FFmpeg 状态横幅 - 显眼位置 */}
            {error ? (
              <div className="flex items-start gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium">{t('animation.ffmpegError')}</div>
                  <div className="text-xs text-red-300/80 break-all mt-0.5">{error}</div>
                </div>
              </div>
            ) : !ffmpegReady ? (
              <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2.5">
                <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                <div className="text-sm">
                  <div className="text-amber-200 font-medium">{t('animation.ffmpegWarming')}</div>
                  <div className="text-xs text-amber-300/70 mt-0.5">
                    {t('animation.ffmpegWarmingDesc')}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-1.5 text-sm text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t('animation.ffmpegReady')}</span>
              </div>
            )}

            {/* Format */}
            <div>
              <label className="text-sm text-zinc-200 mb-2 block">
                {t('animation.format')}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['gif', 'webp'] as AnimationFormat[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => update('format', f)}
                    className={`
                      px-3 py-2.5 text-sm font-medium rounded-lg uppercase transition-colors
                      ${config.format === f
                        ? 'bg-amber-500 text-black'
                        : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      }
                    `}
                  >
                    {f === 'gif' ? 'GIF' : 'WebP'}
                  </button>
                ))}
              </div>
            </div>

            {/* FPS + Width */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-200 mb-2 block">FPS</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {FPS_OPTIONS.map((f) => (
                    <button
                      key={f}
                      onClick={() => update('fps', f)}
                      className={`
                        py-1.5 text-xs font-mono rounded-lg transition-colors
                        ${config.fps === f
                          ? 'bg-amber-500 text-black'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }
                      `}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm text-zinc-200 mb-2 block">
                  {t('animation.width')}
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {WIDTH_OPTIONS.map((w) => (
                    <button
                      key={w}
                      onClick={() => update('width', w)}
                      className={`
                        py-1.5 text-xs font-mono rounded-lg transition-colors
                        ${config.width === w
                          ? 'bg-amber-500 text-black'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }
                      `}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quality (WebP only) */}
            {config.format === 'webp' && (
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-sm text-zinc-200">{t('animation.quality')}</label>
                  <span className="text-xs text-amber-400 font-mono">{config.quality}</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={100}
                  step={5}
                  value={config.quality}
                  onChange={(e) => update('quality', parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500"
                />
              </div>
            )}

            {/* Loop */}
            <button
              onClick={() => update('loop', !config.loop)}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors text-left"
            >
              <span className="text-sm text-zinc-200">{t('animation.loop')}</span>
              <span
                className={`
                  w-9 h-5 rounded-full relative transition-colors shrink-0
                  ${config.loop ? 'bg-amber-500' : 'bg-zinc-700'}
                `}
              >
                <span
                  className={`
                    absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform
                    ${config.loop ? 'translate-x-4' : 'translate-x-0.5'}
                  `}
                />
              </span>
            </button>

            {/* Info */}
            <div className="text-xs text-zinc-500 bg-zinc-800/50 rounded-lg px-3 py-2 space-y-1">
              <div className="flex justify-between">
                <span>{t('animation.estimatedDuration')}:</span>
                <span className="font-mono">{(estimatedDurationMs / 1000).toFixed(2)}s</span>
              </div>
              {result && (
                <div className="flex justify-between text-amber-300">
                  <span>{t('animation.fileSize')}:</span>
                  <span className="font-mono">{result.fileSizeMB.toFixed(2)} MB</span>
                </div>
              )}
            </div>

            {/* Progress */}
            {isEncoding && (
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>{t('animation.encoding')}</span>
                  <span className="font-mono">{Math.round(progress * 100)}%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 transition-all duration-200"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Result preview */}
            {result && (
              <div className="bg-zinc-800/50 rounded-lg p-3 flex items-center gap-3">
                <ImageIcon className="w-8 h-8 text-amber-400" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-zinc-200 truncate">{result.fileName}</div>
                  <div className="text-xs text-zinc-500">
                    {result.width}×{result.height} · {result.frameCount} {t('gallery.frames')}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
            >
              {t('smartSelect.cancel')}
            </button>
            {result ? (
              <button
                onClick={handleDownload}
                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-400 text-black font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                {t('animation.download')}
              </button>
            ) : (
              <button
                onClick={handleEncode}
                disabled={!canEncode}
                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                {isEncoding ? <Loader2 className="w-4 h-5 animate-spin" /> : <Film className="w-4 h-4" />}
                {t('animation.encode')}
              </button>
            )}
          </div>
        </div>
      </div>
    </Portal>
  );
}