import { useEffect, useMemo, useState } from 'react';
import { X, LayoutGrid, Type, Image as ImageIcon, Download, Loader2, AlertCircle } from 'lucide-react';
import { Portal } from './Portal';
import { useLanguage } from '../i18n/LanguageContext';
import {
  DEFAULT_STORYBOARD_CONFIG,
  generateStoryboard,
  downloadStoryboard,
  type StoryboardConfig,
} from '../utils/storyboardGenerator';
import type { Frame } from './Gallery';

interface StoryboardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  frames: Frame[];
  videoFileName: string;
}

const BG_PRESETS = [
  { value: '#0f0f17', labelKey: 'dark' },
  { value: '#1a1a1a', labelKey: 'charcoal' },
  { value: '#ffffff', labelKey: 'light' },
  { value: '#f5f5f4', labelKey: 'cream' },
] as const;

const COL_OPTIONS = [3, 4, 5, 6, 7, 8];
const TS_FORMATS: Array<{ value: StoryboardConfig['timestampFormat']; label: string }> = [
  { value: 'mm:ss', label: '00:23' },
  { value: 'mm:ss.fff', label: '00:23.456' },
  { value: 's', label: '23.4s' },
];

export function StoryboardDialog({ isOpen, onClose, frames, videoFileName }: StoryboardDialogProps) {
  const { t } = useLanguage();
  const [config, setConfig] = useState<StoryboardConfig>(DEFAULT_STORYBOARD_CONFIG);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  // 重置状态
  useEffect(() => {
    if (isOpen) {
      setConfig(DEFAULT_STORYBOARD_CONFIG);
      setError(null);
      setPreviewDataUrl(null);
    }
  }, [isOpen]);

  // 帧数变化时调整 columns 上限
  const validColumns = useMemo(
    () => COL_OPTIONS.filter((c) => c <= Math.max(1, frames.length)),
    [frames.length]
  );

  const updateConfig = <K extends keyof StoryboardConfig>(key: K, value: StoryboardConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handlePreview = async () => {
    if (frames.length === 0) return;
    setError(null);
    setIsGenerating(true);
    try {
      // 预览用较低质量、较小尺寸（首屏 6 帧）
      const previewFrames = frames.slice(0, Math.min(6, frames.length));
      const result = await generateStoryboard(previewFrames, videoFileName, {
        ...config,
        quality: 0.6,
        maxFileSizeMB: 1.5,
      });
      setPreviewDataUrl(result.dataUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Preview failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (frames.length === 0) return;
    setError(null);
    setIsGenerating(true);
    try {
      const result = await generateStoryboard(frames, videoFileName, config);
      downloadStoryboard(result);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isOpen) return null;

  const canGenerate = frames.length >= 2;

  return (
    <Portal>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
        <div className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-amber-400" />
              {t('storyboard.title')}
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
                {t('storyboard.subtitle')} ({frames.length} {t('gallery.frames')})
              </p>

              {/* Columns */}
              <div>
                <label className="text-sm text-zinc-200 mb-2 flex items-center gap-1.5">
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {t('storyboard.columns')}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {COL_OPTIONS.map((c) => {
                    const disabled = c > frames.length;
                    const selected = config.columns === c;
                    return (
                      <button
                        key={c}
                        onClick={() => !disabled && updateConfig('columns', c)}
                        disabled={disabled}
                        className={`
                          py-2 text-sm font-medium rounded-lg transition-colors
                          ${selected
                            ? 'bg-amber-500 text-black'
                            : disabled
                              ? 'bg-zinc-800/50 text-zinc-600 cursor-not-allowed'
                              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                          }
                        `}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
                {validColumns.length === 0 && (
                  <p className="text-xs text-amber-400 mt-2">{t('storyboard.needMoreFrames')}</p>
                )}
              </div>

              {/* Toggles */}
              <div className="space-y-2">
                <ToggleRow
                  icon={<Type className="w-3.5 h-3.5" />}
                  label={t('storyboard.showHeader')}
                  checked={config.showHeader}
                  onChange={(v) => updateConfig('showHeader', v)}
                />
                <ToggleRow
                  icon={<ImageIcon className="w-3.5 h-3.5" />}
                  label={t('storyboard.showTimestamp')}
                  checked={config.showTimestamp}
                  onChange={(v) => updateConfig('showTimestamp', v)}
                />
              </div>

              {/* Timestamp format (only when showTimestamp) */}
              {config.showTimestamp && (
                <div>
                  <label className="text-sm text-zinc-200 mb-2 block">
                    {t('storyboard.timestampFormat')}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {TS_FORMATS.map((f) => (
                      <button
                        key={f.value}
                        onClick={() => updateConfig('timestampFormat', f.value)}
                        className={`
                          py-2 text-xs font-mono rounded-lg transition-colors
                          ${config.timestampFormat === f.value
                            ? 'bg-amber-500 text-black'
                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                          }
                        `}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Background */}
              <div>
                <label className="text-sm text-zinc-200 mb-2 block">
                  {t('storyboard.backgroundColor')}
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {BG_PRESETS.map((p) => (
                    <button
                      key={p.value}
                      onClick={() => updateConfig('backgroundColor', p.value)}
                      className={`
                        relative h-12 rounded-lg transition-all border-2
                        ${config.backgroundColor === p.value
                          ? 'border-amber-400 scale-105'
                          : 'border-zinc-700 hover:border-zinc-500'
                        }
                      `}
                      style={{ backgroundColor: p.value }}
                      title={t(`storyboard.bg.${p.labelKey}`)}
                    >
                      <span
                        className={`
                          absolute inset-0 flex items-center justify-center text-[10px] font-medium
                          ${parseInt(p.value.slice(1, 3), 16) > 128 ? 'text-zinc-900' : 'text-white'}
                        `}
                      >
                        {t(`storyboard.bg.${p.labelKey}`)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality */}
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-sm text-zinc-200">{t('storyboard.quality')}</label>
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
                  onChange={(e) => updateConfig('quality', parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>

            {/* 右：预览 */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-zinc-200">{t('storyboard.preview')}</span>
                <button
                  onClick={handlePreview}
                  disabled={!canGenerate || isGenerating}
                  className="text-xs text-amber-400 hover:text-amber-300 disabled:text-zinc-600 disabled:cursor-not-allowed"
                >
                  {t('storyboard.refreshPreview')}
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mb-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex-1 min-h-[200px] bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-center overflow-hidden">
                {isGenerating && !previewDataUrl ? (
                  <div className="flex flex-col items-center gap-2 text-zinc-500">
                    <Loader2 className="w-6 h-5 animate-spin" />
                    <span className="text-xs">{t('storyboard.generating')}</span>
                  </div>
                ) : previewDataUrl ? (
                  <img
                    src={previewDataUrl}
                    alt="preview"
                    className="w-full h-auto max-h-[400px] object-contain"
                  />
                ) : (
                  <div className="text-center text-zinc-500 text-sm px-6 py-8">
                    {canGenerate ? t('storyboard.previewHint') : t('storyboard.needMoreFrames')}
                  </div>
                )}
              </div>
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
              onClick={handleDownload}
              disabled={!canGenerate || isGenerating}
              className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {t('storyboard.download')}
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
}

// ---------- 子组件

function ToggleRow({
  icon,
  label,
  checked,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between gap-3 px-3 py-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors text-left"
    >
      <span className="flex items-center gap-2 text-sm text-zinc-200">
        {icon}
        {label}
      </span>
      <span
        className={`
          w-9 h-5 rounded-full relative transition-colors shrink-0
          ${checked ? 'bg-amber-500' : 'bg-zinc-700'}
        `}
      >
        <span
          className={`
            absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform
            ${checked ? 'translate-x-4' : 'translate-x-0.5'}
          `}
        />
      </span>
    </button>
  );
}