import { useCallback, useEffect, useRef, useState } from 'react';
import type { Frame } from '../components/Gallery';
import { rankFrames, type RankOptions, type ScoredFrame } from '../utils/frameScorer';

// ---------- 类型

export interface SmartSelectProgress {
  done: number;
  total: number;
}

export interface UseSmartSelectReturn {
  isRunning: boolean;
  progress: SmartSelectProgress | null;
  scored: ScoredFrame[];
  error: Error | null;
  /**
   * 触发评分。
   * - frames 为空时直接返回空数组（不抛错）
   * - 已在运行中会先取消上一轮再开始新一轮
   * - 取消后通过状态返回上一次成功的结果（如果调用方依赖返回值）
   */
  run: (
    frames: Frame[],
    options?: Omit<RankOptions, 'onProgress' | 'signal'>
  ) => Promise<ScoredFrame[]>;
  /** 中止当前评分（不修改已有 scored 结果） */
  cancel: () => void;
  /** 清空所有状态（包括进行中的评分） */
  reset: () => void;
}

// ---------- Hook 实现

/**
 * Smart Select 状态 hook - 包装 frameScorer.rankFrames
 *
 * 负责：
 * - 把 rankFrames 的 Promise 进度同步到 React state
 * - 提供 cancel（中止当前评分）和 reset（清空）
 * - 组件卸载时自动 abort，避免 setState-after-unmount 警告
 *
 * 不负责：
 * - 选择 Top N（应在调用方基于 scored 自行处理）
 * - 把选中的 id 写回 App 的 selectedIds（应在调用方处理）
 *
 * 用法：
 *   const { scored, isRunning, progress, run, cancel } = useSmartSelect();
 *
 *   const handleSmart = async () => {
 *     const result = await run(frames, {
 *       weights: { sharpness: 2, novelty: 1.5, blur: 1 },
 *       noveltyWindow: 8,
 *     });
 *     const topIds = new Set(
 *       [...result].sort((a, b) => b.score - a.score).slice(0, 30).map(f => f.id)
 *     );
 *     setSelectedIds(topIds);
 *   };
 */
export function useSmartSelect(): UseSmartSelectReturn {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState<SmartSelectProgress | null>(null);
  const [scored, setScored] = useState<ScoredFrame[]>([]);
  const [error, setError] = useState<Error | null>(null);

  // 用 ref 让 run 回调拿到最新 scored 而不依赖进 deps（保持 run 引用稳定）
  const scoredRef = useRef<ScoredFrame[]>([]);
  useEffect(() => {
    scoredRef.current = scored;
  }, [scored]);

  const abortRef = useRef<AbortController | null>(null);
  // 防止卸载后写状态（React 18 不会警告但仍可能引发副作用）
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const run = useCallback(
    async (
      frames: Frame[],
      options?: Omit<RankOptions, 'onProgress' | 'signal'>
    ): Promise<ScoredFrame[]> => {
      // 空输入短路
      if (frames.length === 0) {
        if (mountedRef.current) {
          setScored([]);
          setIsRunning(false);
          setProgress(null);
        }
        return [];
      }

      // 取消上一轮（如有）
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      if (mountedRef.current) {
        setIsRunning(true);
        setError(null);
        setProgress({ done: 0, total: frames.length });
      }

      try {
        const result = await rankFrames(frames, {
          ...options,
          signal: controller.signal,
          onProgress: (done: number, total: number) => {
            if (mountedRef.current && !controller.signal.aborted) {
              setProgress({ done, total });
            }
          },
        });

        // 取消 / 卸载路径：不覆盖状态，返回上一轮结果
        if (controller.signal.aborted || !mountedRef.current) {
          return scoredRef.current;
        }

        setScored(result);
        return result;
      } catch (err) {
        const e = err instanceof Error ? err : new Error(String(err));
        // 中止错误静默处理
        if (e.name === 'AbortError' || controller.signal.aborted) {
          return scoredRef.current;
        }
        if (mountedRef.current) {
          setError(e);
        }
        throw e;
      } finally {
        if (mountedRef.current && abortRef.current === controller) {
          setIsRunning(false);
          abortRef.current = null;
        }
      }
    },
    []
  );

  const cancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsRunning(false);
    setProgress(null);
    setScored([]);
    setError(null);
  }, []);

  return { isRunning, progress, scored, error, run, cancel, reset };
}