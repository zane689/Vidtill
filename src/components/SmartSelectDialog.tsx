import { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles, X, Loader2, AlertCircle, Check } from 'lucide-react';
import { Portal } from './Portal';
import { useLanguage } from '../i18n/LanguageContext';
import { useSmartSelect } from '../hooks/useSmartSelect';
import type { Frame } from './Gallery';
import type { ScoredFrame } from '../utils/frameScorer';

interface SmartSelectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  frames: Frame[];
  /** 用户点击"应用"时回调，第二参数 'replace' | 'merge' 由用户在弹窗内选择 */
  onApply: (mode: 'replace' | 'merge', selectedIds: Set<string>) => void;
}

interface WeightsState {
  blur: number;
  sharpness: number;
  novelty: number;
}

const DEFAULT_WEIGHTS: WeightsState = { blur: 1, sharpness: 1.5, novelty: 1.2 };
const DEFAULT_TOP_N = 30;
const DEFAULT_NOVELTY_WINDOW = 5;
const PREVIEW_COUNT = 12;
const RE_SCORE_DEBOUNCE_MS = 250;

/**
 * Smart Select 弹窗 - 配置评分权重 → 预览 Top 12 → 应用 Top N 到选择集
 *
 * 自动行为：
 * - 打开时立即按当前参数评分一次
 * - 权重/窗口变化 → 250ms debounce 重跑
 * - 关闭时清理评分状态
 */
export function SmartSelectDialog({ isOpen, onClose, frames, onApply }: SmartSelectDialogProps) {
  const { t } = useLanguage();
  const { isRunning, progress, scored, error, run, cancel, reset } = useSmartSelect();

  const [weights, setWeights] = useState<WeightsState>(DEFAULT_WEIGHTS);
  const [topN, setTopN] = useState(DEFAULT_TOP_N);
  const [noveltyWindow, setNoveltyWindow] = useState(DEFAULT_NOVELTY_WINDOW);
  const [applyMode, setApplyMode] = useState<'replace' | 'merge'>('replace');

  const debounceRef = useRef<number | null>(null);

  // 打开时 & 参数变化时：debounce 重跑评分
  useEffect(() => {
    if (!isOpen || frames.length === 0) return;

    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => {
      run(frames, { weights, noveltyWindow });
    }, RE_SCORE_DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, [isOpen, frames, weights, noveltyWindow, run]);

  // 关闭时清理
  useEffect(() => {
    if (!isOpen) {
      cancel();
      reset();
      setWeights(DEFAULT_WEIGHTS);
      setTopN(DEFAULT_TOP_N);
      setNoveltyWindow(DEFAULT_NOVELTY_WINDOW);
      setApplyMode('replace');
    }
  }, [isOpen, cancel, reset]);

  // 预览：分数最高的 PREVIEW_COUNT 帧
  const previewFrames = useMemo<ScoredFrame[]>(() => {
    return [...scored].sort((a, b) => b.score - a.score).slice(0, PREVIEW_COUNT);
  }, [scored]);

  const handleApply = () => {
    if (scored.length === 0) return;
    const top = [...scored].sort((a, b) => b.score - a.score).slice(0, topN);
    onApply(applyMode, new Set(top.map(f => f.id)));
    onClose();
  };

  if (!isOpen) return null;

  const effectiveTopN = Math.min(topN, scored.length);

  return (
    <Portal>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
        <div className="relative w-full max-w-2xl max-h-[90vh] bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              {t('smartSelect.title')}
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
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-6">
            <p className="text-sm text-zinc-400">{t('smartSelect.subtitle')}</p>

            {/* Weights */}
            <section>
              <h3 className="text-sm font-medium text-zinc-300 mb-3">
                {t('smartSelect.weights.title')}
              </h3>
              <div className="space-y-4">
                <WeightSlider
                  label={t('smartSelect.weights.sharpness')}
                  desc={t('smartSelect.weights.sharpnessDesc')}
                  value={weights.sharpness}
                  onChange={(v) => setWeights((w) => ({ ...w, sharpness: v }))}
                />
                <WeightSlider
                  label={t('smartSelect.weights.novelty')}
                  desc={t('smartSelect.weights.noveltyDesc')}
                  value={weights.novelty}
                  onChange={(v) => setWeights((w) => ({ ...w, novelty: v }))}
                />
                <WeightSlider
                  label={t('smartSelect.weights.blur')}
                  desc={t('smartSelect.weights.blurDesc')}
                  value={weights.blur}
                  onChange={(v) => setWeights((w) => ({ ...w, blur: v }))}
                />
              </div>
            </section>

            {/* Top N + Novelty Window */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberField
                label={t('smartSelect.topN')}
                desc={t('smartSelect.topNDesc')}
                value={topN}
                min={1}
                max={Math.max(1, frames.length)}
                onChange={setTopN}
              />
              <NumberField
                label={t('smartSelect.noveltyWindow')}
                desc={t('smartSelect.noveltyWindowDesc')}
                value={noveltyWindow}
                min={1}
                max={30}
                onChange={setNoveltyWindow}
              />
            </section>

            {/* Apply mode (replace vs merge) */}
            <section>
              <h3 className="text-sm font-medium text-zinc-300 mb-3">
                {t('smartSelect.mode')}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setApplyMode('replace')}
                  className={`
                    px-3 py-2.5 text-sm rounded-lg border transition-colors text-left
                    ${applyMode === 'replace'
                      ? 'bg-amber-500/10 border-amber-400 text-amber-200'
                      : 'bg-zinc-800/50 border-zinc-700 text-zinc-300 hover:border-zinc-600'
                    }
                  `}
                >
                  {t('smartSelect.replace')}
                </button>
                <button
                  onClick={() => setApplyMode('merge')}
                  className={`
                    px-3 py-2.5 text-sm rounded-lg border transition-colors text-left
                    ${applyMode === 'merge'
                      ? 'bg-violet-500/10 border-violet-400 text-violet-200'
                      : 'bg-zinc-800/50 border-zinc-700 text-zinc-300 hover:border-zinc-600'
                    }
                  `}
                >
                  {t('smartSelect.merge')}
                </button>
              </div>
            </section>

            {/* Preview */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-zinc-300">
                  {t('smartSelect.preview')}
                </h3>
                {progress && (
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    {isRunning && <Loader2 className="w-3 h-3 animate-spin" />}
                    {progress.done}/{progress.total}
                  </span>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mb-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t('smartSelect.error')}: {error.message}</span>
                </div>
              )}

              {frames.length === 0 ? (
                <div className="text-sm text-zinc-500 py-8 text-center border border-dashed border-zinc-800 rounded-lg">
                  {t('smartSelect.empty')}
                </div>
              ) : previewFrames.length === 0 && !isRunning ? (
                <div className="text-sm text-zinc-500 py-8 text-center border border-dashed border-zinc-800 rounded-lg">
                  {t('smartSelect.previewEmpty')}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {previewFrames.map((f, i) => (
                    <div
                      key={f.id}
                      className="relative aspect-video rounded-md overflow-hidden border border-zinc-800 bg-zinc-950"
                    >
                      <img
                        src={f.dataUrl}
                        alt={`rank ${i + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/70 text-[10px] text-white font-medium rounded">
                        #{i + 1}
                      </div>
                      <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/70 text-[10px] text-zinc-300 font-mono rounded">
                        {formatPreviewTime(f.timestamp)}
                      </div>
                      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-amber-500/90 text-[10px] text-black font-bold rounded font-mono">
                        {(f.score * 100).toFixed(0)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
            <div className="text-xs text-zinc-500">
              {scored.length > 0 && t('smartSelect.appliedHint', { n: effectiveTopN })}
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              >
                {t('smartSelect.cancel')}
              </button>
              <button
                onClick={handleApply}
                disabled={isRunning || scored.length === 0}
                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                {t('smartSelect.apply')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
}

// ---------- 子组件

function WeightSlider({
  label,
  desc,
  value,
  onChange,
}: {
  label: string;
  desc: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-start justify-between mb-1 gap-3">
        <div className="min-w-0">
          <div className="text-sm text-zinc-200">{label}</div>
          <div className="text-xs text-zinc-500">{desc}</div>
        </div>
        <div className="text-sm text-amber-400 font-mono shrink-0">{value.toFixed(1)}</div>
      </div>
      <input
        type="range"
        min={0}
        max={3}
        step={0.1}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-amber-500"
      />
    </div>
  );
}

function NumberField({
  label,
  desc,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  desc: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="text-sm text-zinc-200 mb-1">{label}</div>
      <div className="text-xs text-zinc-500 mb-2">{desc}</div>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const v = parseInt(e.target.value, 10);
          if (Number.isFinite(v)) {
            onChange(Math.max(min, Math.min(max, v)));
          }
        }}
        className="w-full px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:border-amber-500 focus:outline-none"
      />
    </div>
  );
}

/** 预览用的时间戳格式化：mm:ss */
function formatPreviewTime(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
}