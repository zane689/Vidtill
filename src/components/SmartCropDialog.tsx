import { useEffect, useMemo, useState } from 'react';
import { Crop, X, Loader2, AlertCircle, Download, ScanFace } from 'lucide-react';
import { Portal } from './Portal';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ASPECT_PRESETS,
  DEFAULT_CROP_CONFIG,
  computeCropRect,
  cropFrame,
  resolveAnchor,
  type Anchor,
  type AnchorMode,
  type AspectPreset,
  type CropConfig,
  type CroppedFrame,
} from '../utils/smartCrop';
import JSZip from 'jszip';
import type { Frame } from './Gallery';

interface SmartCropDialogProps {
  isOpen: boolean;
  onClose: () => void;
  frames: Frame[];
  videoFileName: string;
}

const ANCHOR_OPTIONS: AnchorMode[] = ['center', 'top', 'bottom', 'face'];
const WIDTH_OPTIONS = [720, 1080, 1440, 1920];

export function SmartCropDialog({ isOpen, onClose, frames, videoFileName }: SmartCropDialogProps) {
  const { t } = useLanguage();
  const [config, setConfig] = useState<CropConfig>(DEFAULT_CROP_CONFIG);
  const [preview, setPreview] = useState<CroppedFrame | null>(null);
  const [previewAnchor, setPreviewAnchor] = useState<Anchor | null>(null);
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState({ done: 0, total: 0 });

  useEffect(() => {
    if (isOpen) {
      setConfig(DEFAULT_CROP_CONFIG);
      setPreview(null);
      setPreviewAnchor(null);
      setError(null);
      setProgress({ done: 0, total: 0 });
    }
  }, [isOpen]);

  const update = <K extends keyof CropConfig>(k: K, v: CropConfig[K]) => {
    setConfig((prev) => ({ ...prev, [k]: v }));
  };

  const targetRatio = useMemo(() => {
    if (config.aspectPreset === ('custom' as AspectPreset)) {
      return { w: config.customW || 1, h: config.customH || 1 };
    }
    const preset = ASPECT_PRESETS[config.aspectPreset];
    return { w: preset.w, h: preset.h };
  }, [config.aspectPreset, config.customW, config.customH]);

  const handlePreview = async () => {
    if (frames.length === 0) return;
    setError(null);
    setIsWorking(true);
    try {
      const sample = frames[0];
      const img = await loadImage(sample.dataUrl);
      const anchor = await resolveAnchor(config.anchor, sample);
      setPreviewAnchor(anchor);
      const crop = computeCropRect(
        img.width,
        img.height,
        targetRatio.w,
        targetRatio.h,
        anchor
      );
      const cropped = await cropFrame(
        sample,
        crop,
        Math.min(config.outputWidth, 720),
        'jpeg',
        0.8
      );
      setPreview(cropped);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Preview failed');
    } finally {
      setIsWorking(false);
    }
  };

  const handleExportAll = async () => {
    if (frames.length === 0) return;
    setError(null);
    setIsWorking(true);
    setProgress({ done: 0, total: frames.length });
    try {
      const zip = new JSZip();
      const folder = zip.folder('cropped_frames');
      const cleanName = videoFileName.replace(/\.[^/.]+$/, '') || 'video';
      const aspectLabel = `${targetRatio.w}x${targetRatio.h}`.replace(':', 'x');

      for (let i = 0; i < frames.length; i++) {
        const f = frames[i];
        const img = await loadImage(f.dataUrl);
        const anchor = await resolveAnchor(config.anchor, f);
        const crop = computeCropRect(
          img.width,
          img.height,
          targetRatio.w,
          targetRatio.h,
          anchor
        );
        const cropped = await cropFrame(f, crop, config.outputWidth, config.format, config.quality);
        const base64 = cropped.dataUrl.split(',')[1];
        const fileName = `${cleanName}_${aspectLabel}_${String(i + 1).padStart(3, '0')}.${config.format}`;
        folder?.file(fileName, base64, { base64: true });
        setProgress({ done: i + 1, total: frames.length });
        // 每 5 帧让出主线程
        if ((i + 1) % 5 === 0) {
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${cleanName}_cropped_${frames.length}frames.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Export failed');
    } finally {
      setIsWorking(false);
    }
  };

  if (!isOpen) return null;

  const canExport = frames.length >= 1 && !isWorking;

  return (
    <Portal>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
        <div className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Crop className="w-5 h-5 text-amber-400" />
              {t('smartCrop.title')}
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
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 grid md:grid-cols-2 gap-6">
            {/* 左：配置 */}
            <div className="space-y-5">
              <p className="text-sm text-zinc-400">
                {t('smartCrop.subtitle')} ({frames.length} {t('gallery.frames')})
              </p>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Aspect ratio */}
              <div>
                <label className="text-sm text-zinc-200 mb-2 block">
                  {t('smartCrop.aspectRatio')}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {Object.entries(ASPECT_PRESETS).map(([key, p]) => (
                    <button
                      key={key}
                      onClick={() => update('aspectPreset', key as AspectPreset)}
                      className={`
                        px-2 py-2 text-xs font-medium rounded-lg transition-colors
                        ${config.aspectPreset === key
                          ? 'bg-amber-500 text-black'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }
                      `}
                    >
                      <div className="text-base leading-none mb-0.5">{p.emoji}</div>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Anchor */}
              <div>
                <label className="text-sm text-zinc-200 mb-2 flex items-center gap-1.5">
                  <ScanFace className="w-3.5 h-3.5" />
                  {t('smartCrop.anchor')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {ANCHOR_OPTIONS.map((a) => (
                    <button
                      key={a}
                      onClick={() => update('anchor', a)}
                      className={`
                        px-2 py-2 text-xs rounded-lg transition-colors
                        ${config.anchor === a
                          ? 'bg-amber-500 text-black'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }
                      `}
                    >
                      {t(`smartCrop.anchors.${a}`)}
                    </button>
                  ))}
                </div>
                {config.anchor === 'face' && previewAnchor && (
                  <p className="text-xs text-zinc-500 mt-1.5">
                    {previewAnchor.detected
                      ? t('smartCrop.faceDetected', {
                          x: Math.round(previewAnchor.x * 100),
                          y: Math.round(previewAnchor.y * 100),
                        })
                      : t('smartCrop.faceFallback')}
                  </p>
                )}
              </div>

              {/* Output width */}
              <div>
                <label className="text-sm text-zinc-200 mb-2 block">
                  {t('smartCrop.outputWidth')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {WIDTH_OPTIONS.map((w) => (
                    <button
                      key={w}
                      onClick={() => update('outputWidth', w)}
                      className={`
                        py-1.5 text-xs font-mono rounded-lg transition-colors
                        ${config.outputWidth === w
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

              {/* Format + quality */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-zinc-200 mb-2 block">
                    {t('smartCrop.format')}
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {(['jpeg', 'png', 'webp'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => update('format', f)}
                        className={`
                          py-1.5 text-xs uppercase rounded-lg transition-colors
                          ${config.format === f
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
                {config.format !== 'png' && (
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="text-sm text-zinc-200">{t('smartCrop.quality')}</label>
                      <span className="text-xs text-amber-400 font-mono">
                        {Math.round(config.quality * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1}
                      step={0.05}
                      value={config.quality}
                      onChange={(e) => update('quality', parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* 右：预览 */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-zinc-200">{t('smartCrop.preview')}</span>
                <button
                  onClick={handlePreview}
                  disabled={frames.length === 0 || isWorking}
                  className="text-xs text-amber-400 hover:text-amber-300 disabled:text-zinc-600"
                >
                  {t('storyboard.refreshPreview')}
                </button>
              </div>

              <div
                className="flex-1 min-h-[240px] bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-center overflow-hidden"
                style={{ aspectRatio: `${targetRatio.w} / ${targetRatio.h}` }}
              >
                {isWorking && !preview ? (
                  <div className="flex flex-col items-center gap-2 text-zinc-500">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span className="text-xs">{t('smartCrop.generating')}</span>
                  </div>
                ) : preview ? (
                  <img
                    src={preview.dataUrl}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center text-zinc-500 text-sm px-6">
                    {frames.length === 0 ? t('smartCrop.needFrames') : t('smartCrop.previewHint')}
                  </div>
                )}
              </div>

              {progress.total > 0 && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span>{t('smartCrop.exporting')}</span>
                    <span className="font-mono">{progress.done}/{progress.total}</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all duration-200"
                      style={{ width: `${(progress.done / progress.total) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
            >
              {t('smartSelect.cancel')}
            </button>
            <button
              onClick={handleExportAll}
              disabled={!canExport}
              className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {t('smartCrop.exportAll')}
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}