import { useState, useRef, useCallback, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { VideoPlayer } from './components/VideoPlayer';
import { Gallery, type Frame } from './components/Gallery';
import { SelectionBar } from './components/SelectionBar';
import { EnvironmentCheck } from './components/EnvironmentCheck';
import { ExtractionWizard, type ExtractConfig } from './components/ExtractionWizard';
import { DownloadConfigDialog, type ImageFormat } from './components/DownloadConfigDialog';
import { LongImageConfigDialog, type LongImageConfig } from './components/LongImageConfigDialog';
import { SmartSelectDialog } from './components/SmartSelectDialog';
import { StoryboardDialog } from './components/StoryboardDialog';
import { GifDialog } from './components/GifDialog';
import { SmartCropDialog } from './components/SmartCropDialog';
import { generateCinematicLongImage } from './utils/longImageGenerator';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { LanguageProvider } from './i18n/LanguageContext';
import { yieldToMain } from './hooks/useINPOptimization';
import { getCurrentRoute, navigateTo, isDocumentIsolated, type PageType } from './utils/router';

// 懒加载非关键组件
const PWAInstallPrompt = lazy(() => import('./components/PWAInstallPrompt').then(m => ({ default: m.PWAInstallPrompt })));
const LandingPage = lazy(() => import('./components/LandingPage').then(m => ({ default: m.LandingPage })));
const BlogPage = lazy(() => import('./components/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogArticle = lazy(() => import('./components/BlogArticle').then(m => ({ default: m.BlogArticle })));
const PrivacyPage = lazy(() => import('./components/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutPage })));
const VideoToImagesPage = lazy(() => import('./components/VideoToImagesPage').then(m => ({ default: m.VideoToImagesPage })));

// 简单的加载占位符
const LazyLoadFallback = () => null;

// PageType 定义集中在 utils/router.ts，避免两处漂移

function AppContent() {
  // Enable smooth scroll
  useSmoothScroll();

  // 初始路由从真实 URL 解析（支持直接访问 /blog、/blog/<slug>）
  const initialRoute = getCurrentRoute();

  const [currentPage, setCurrentPage] = useState<PageType>(initialRoute.page);
  const [currentArticleSlug, setCurrentArticleSlug] = useState<string>(initialRoute.slug ?? '');
  const [showApp, setShowApp] = useState(initialRoute.page === 'app');
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [showWizard, setShowWizard] = useState(false);
  const [showDownloadDialog, setShowDownloadDialog] = useState(false);
  const [showLongImageDialog, setShowLongImageDialog] = useState(false);
  const [longImageFrames, setLongImageFrames] = useState<Frame[]>([]);
  const [showSmartSelect, setShowSmartSelect] = useState(false);
  const [showStoryboard, setShowStoryboard] = useState(false);
  const [showGif, setShowGif] = useState(false);
  const [showSmartCrop, setShowSmartCrop] = useState(false);

  // 视频信息
  const [videoInfo, setVideoInfo] = useState({
    duration: 0,
    fps: 30,
    totalFrames: 0,
    width: 0,
    height: 0
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // 预热 FFmpeg.wasm（GIF/WebP 动画需要）
  // 使用 ffmpegSingleton 避免与 GifDialog 重复加载
  useEffect(() => {
    let cancelled = false;
    const warm = async () => {
      try {
        const { getFFmpeg } = await import('./utils/ffmpegSingleton');
        await getFFmpeg();
        if (!cancelled) setFfmpegLoaded(true);
      } catch (err) {
        console.warn('[FFmpeg] Pre-warm failed (GIF/WebP will be unavailable):', err);
        if (!cancelled) setFfmpegLoaded(true);
      }
    };
    const timer = setTimeout(warm, 100);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // 处理视频加载，获取视频信息
  const handleVideoLoad = useCallback((file: File) => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }

    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setVideoFile(file);
    setFrames([]);
    setSelectedIds(new Set());

    // 创建临时视频元素获取信息
    const tempVideo = document.createElement('video');
    tempVideo.preload = 'metadata';
    tempVideo.onloadedmetadata = () => {
      const duration = tempVideo.duration;
      // 估算 FPS（实际 FPS 需要更复杂的检测）
      const estimatedFps = 30;
      const totalFrames = Math.floor(duration * estimatedFps);
      
      setVideoInfo({
        duration,
        fps: estimatedFps,
        totalFrames,
        width: tempVideo.videoWidth,
        height: tempVideo.videoHeight
      });
    };
    tempVideo.src = url;
  }, [videoUrl]);

  // 增强的提取函数
  const handleExtract = useCallback(async (config: ExtractConfig) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !videoFile) return;

    setIsExtracting(true);
    setExtractionProgress(0);
    setShowWizard(false);
    
    // 创建新的 AbortController
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const videoName = videoFile.name.replace(/\.[^/.]+$/, '');
    
    // Set canvas to video dimensions
    canvas.width = video.videoWidth || videoInfo.width;
    canvas.height = video.videoHeight || videoInfo.height;

    // Pause video during extraction
    video.pause();

    // 根据配置生成时间戳列表
    const timestamps: number[] = [];
    
    switch (config.mode) {
      case 'timeInterval': {
        // 按时间间隔提取
        const interval = config.timeIntervalSeconds;
        for (let t = 0; t < videoInfo.duration; t += interval) {
          timestamps.push(t * 1000);
        }
        break;
      }
      
      case 'frameInterval': {
        // 按帧间隔提取
        const frameInterval = config.frameInterval;
        const frameTime = 1000 / videoInfo.fps;
        for (let i = 0; i < videoInfo.totalFrames; i += frameInterval) {
          timestamps.push(i * frameTime);
        }
        break;
      }
      
      case 'fixedFps': {
        // 固定 FPS 提取
        const interval = 1000 / config.targetFps;
        for (let t = 0; t < videoInfo.duration * 1000; t += interval) {
          timestamps.push(t);
        }
        break;
      }
      
      case 'keyframe': {
        // 关键帧提取 - 模拟关键帧位置（实际实现需要 FFmpeg）
        // 关键帧通常每 2-10 秒一个，这里用 5 秒估算
        const keyframeInterval = 5000; // 5 秒
        for (let t = 0; t < videoInfo.duration * 1000; t += keyframeInterval) {
          timestamps.push(t);
        }
        break;
      }
      
      case 'timeRange': {
        // 指定时间段提取
        const { startTime, endTime, timeIntervalSeconds } = config;
        const interval = timeIntervalSeconds * 1000;
        for (let t = startTime; t <= endTime && t <= videoInfo.duration * 1000; t += interval) {
          timestamps.push(t);
        }
        break;
      }
      
      case 'precise': {
        // 精准跳帧
        if (config.preciseTimestamps.length > 0) {
          timestamps.push(...config.preciseTimestamps);
        } else if (config.preciseFrameNumbers.length > 0) {
          const frameTime = 1000 / videoInfo.fps;
          timestamps.push(...config.preciseFrameNumbers.map(f => f * frameTime));
        }
        timestamps.sort((a, b) => a - b);
        break;
      }
    }

    const extractedFrames: Frame[] = [];
    const total = timestamps.length;

    // 批量处理，每 5 帧让出主线程一次，优化 INP
    const batchSize = 5;
    for (let i = 0; i < timestamps.length; i += batchSize) {
      if (signal.aborted) break;

      const batchEnd = Math.min(i + batchSize, timestamps.length);
      
      for (let j = i; j < batchEnd; j++) {
        const timeMs = timestamps[j];
        const timeSec = timeMs / 1000;
        video.currentTime = timeSec;

        await new Promise<void>((resolve, reject) => {
          if (signal.aborted) { reject(new Error('Extraction aborted')); return; }
          const onSeeked = () => { video.removeEventListener('seeked', onSeeked); resolve(); };
          video.addEventListener('seeked', onSeeked);
        });

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png', 1.0);

        extractedFrames.push({
          id: `${Date.now()}_${j}_${Math.random().toString(36).substr(2, 9)}`,
          dataUrl,
          timestamp: timeMs,
          videoName,
        });
      }

      const progress = Math.round((batchEnd / total) * 100);
      setExtractionProgress(progress);

      if (batchEnd < timestamps.length) await yieldToMain();
    }

    if (!signal.aborted) setFrames(extractedFrames);
    
    setIsExtracting(false);
    setExtractionProgress(0);
    video.currentTime = 0;
  }, [videoFile, videoInfo]);

  const handleReupload = useCallback(() => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(null);
    setVideoFile(null);
    setFrames([]);
    setSelectedIds(new Set());
    setVideoInfo({ duration: 0, fps: 30, totalFrames: 0, width: 0, height: 0 });
  }, [videoUrl]);

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  }, []);

  const handleSelectAll = useCallback(() => setSelectedIds(new Set(frames.map(f => f.id))), [frames]);
  const handleClearSelection = useCallback(() => setSelectedIds(new Set()), []);
  const handleRemoveFrame = useCallback((id: string) => {
    setFrames(prev => prev.filter(f => f.id !== id));
    setSelectedIds(prev => { const newSet = new Set(prev); newSet.delete(id); return newSet; });
  }, []);
  const handleClearAll = useCallback(() => { setFrames([]); setSelectedIds(new Set()); }, []);
  const handleUpdateFrames = useCallback((newFrames: Frame[]) => {
    setFrames(newFrames);
    setSelectedIds(prev => { const newSet = new Set(prev); const existingIds = new Set(newFrames.map(f => f.id)); for (const id of prev) if (!existingIds.has(id)) newSet.delete(id); return newSet; });
  }, []);

  // 处理选择栏下载按钮点击
  const handleSelectionBarDownload = useCallback(() => {
    setShowDownloadDialog(true);
  }, []);

  // 处理长图生成按钮点击
  const handleLongImageClick = useCallback(() => {
    const selectedFrames = frames.filter(f => selectedIds.has(f.id));
    if (selectedFrames.length < 3 || selectedFrames.length > 9) return;
    setLongImageFrames(selectedFrames);
    setShowLongImageDialog(true);
  }, [frames, selectedIds]);

  // 处理故事板按钮点击
  const handleStoryboardClick = useCallback(() => {
    const selectedFrames = frames.filter(f => selectedIds.has(f.id));
    if (selectedFrames.length < 2) return;
    setLongImageFrames(selectedFrames); // 复用 state 存选中帧
    setShowStoryboard(true);
  }, [frames, selectedIds]);

  // GIF/WebP 动画按钮
  const handleGifClick = useCallback(() => {
    const selectedFrames = frames.filter(f => selectedIds.has(f.id));
    if (selectedFrames.length < 2) return;
    setLongImageFrames(selectedFrames);
    setShowGif(true);
  }, [frames, selectedIds]);

  // 智能裁剪按钮（1+ 即可）
  const handleSmartCropClick = useCallback(() => {
    const selectedFrames = frames.filter(f => selectedIds.has(f.id));
    if (selectedFrames.length < 1) return;
    setLongImageFrames(selectedFrames);
    setShowSmartCrop(true);
  }, [frames, selectedIds]);

  // 处理长图生成
  const handleGenerateLongImage = useCallback(async (config: LongImageConfig) => {
    if (longImageFrames.length === 0) return;

    try {
      const result = await generateCinematicLongImage(
        longImageFrames,
        videoFile?.name || 'video',
        config
      );

      // 下载生成的图片
      result.images.forEach((image) => {
        const link = document.createElement('a');
        link.href = image.dataUrl;
        link.download = image.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });

      // 显示成功提示
      if (result.images.length > 1) {
        alert(`Generated ${result.images.length} image parts, total size: ${result.totalSize.toFixed(2)}MB`);
      }
    } catch (error) {
      console.error('Failed to generate long image:', error);
      alert('Failed to generate long image, please try again');
    }
  }, [longImageFrames, videoFile]);

  // 处理选择项下载
  const handleDownloadSelectedWithConfig = useCallback(async (fileName: string, format: ImageFormat, quality: number) => {
    const selectedFrames = frames.filter(f => selectedIds.has(f.id));
    if (selectedFrames.length === 0) return;

    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const folder = zip.folder('selected_frames');

      for (let i = 0; i < selectedFrames.length; i++) {
        const frame = selectedFrames[i];
        const img = new window.Image();
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.src = frame.dataUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const mimeType = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
          const dataUrl = canvas.toDataURL(mimeType, quality);
          const base64Data = dataUrl.split(',')[1];
          const finalFileName = `${String(i + 1).padStart(3, '0')}_${fileName}.${format}`;
          folder?.file(finalFileName, base64Data, { base64: true });
        }
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `${fileName}_${selectedFrames.length}_${Date.now()}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Failed to create zip:', error);
    }
  }, [frames, selectedIds]);

  useEffect(() => {
    return () => { if (videoUrl) URL.revokeObjectURL(videoUrl); abortControllerRef.current?.abort(); };
  }, [videoUrl]);

  // Handle navigation between pages
  // 跨越 /app 隔离边界时整页跳转（重新请求 HTML 以切换 COOP/COEP 响应头），
  // 否则走 SPA pushState。返回 true 表示浏览器已开始整页导航，无需再更新本地状态。
  const handleNavigate = useCallback((page: string, articleSlug?: string) => {
    const nextPage = page as PageType;
    if (navigateTo(nextPage, articleSlug)) return;
    setCurrentPage(nextPage);
    if (articleSlug) {
      setCurrentArticleSlug(articleSlug);
    }
    if (nextPage === 'app') setShowApp(true);
    window.scrollTo(0, 0);
  }, []);

  // 支持浏览器前进/后退
  // popstate 不会重新请求 HTML；若目标页与当前文档的隔离状态不一致，
  // 必须整页 reload 才能拿到正确的响应头（否则广告被 COEP 拦截或 FFmpeg 无 SAB）。
  useEffect(() => {
    const onPopState = () => {
      const route = getCurrentRoute();
      if ((route.page === 'app') !== isDocumentIsolated()) {
        window.location.reload();
        return;
      }
      setCurrentPage(route.page);
      setCurrentArticleSlug(route.slug ?? '');
      if (route.page === 'app') setShowApp(true);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Handle start from landing page
  const handleStart = useCallback(() => {
    if (navigateTo('app')) return;
    setShowApp(true);
    setCurrentPage('app');
    window.scrollTo(0, 0);
  }, []);

  // Render different pages based on currentPage state
  if (currentPage === 'privacy') {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <PrivacyPage onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  if (currentPage === 'about') {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <AboutPage onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  if (currentPage === 'videoToImages') {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <VideoToImagesPage onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  if (currentPage === 'blog') {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <BlogPage onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  if (currentPage === 'article') {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <BlogArticle slug={currentArticleSlug} onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  if (!showApp) {
    return (
      <Suspense fallback={<LazyLoadFallback />}>
        <LandingPage onStart={handleStart} onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  return (
    <div className="overflow-x-hidden">
      <EnvironmentCheck />
      <Suspense fallback={null}><PWAInstallPrompt /></Suspense>
      <Header ffmpegLoaded={ffmpegLoaded} onNavigate={handleNavigate} currentPage={currentPage} />

      <div className="max-w-[1200px] mx-auto w-full px-4 pt-20 sm:pt-24 pb-24 sm:pb-12">
        <VideoPlayer
          videoRef={videoRef}
          videoUrl={videoUrl}
          onVideoLoad={handleVideoLoad}
          onExtractAll={() => setShowWizard(true)}
          onReupload={handleReupload}
          isExtracting={isExtracting}
          extractionProgress={extractionProgress}
        />

        <Gallery frames={frames} selectedIds={selectedIds} onToggleSelect={handleToggleSelect} onSelectAll={handleSelectAll} onClearSelection={handleClearSelection} onRemoveFrame={handleRemoveFrame} onClearAll={handleClearAll} onDownloadSelected={() => {}} onSmartSelectClick={() => setShowSmartSelect(true)} />
      </div>

      <SelectionBar frames={frames} selectedIds={selectedIds} onClearSelection={handleClearSelection} onUpdateFrames={handleUpdateFrames} onDownloadSelected={handleSelectionBarDownload} onLongImageClick={handleLongImageClick} onStoryboardClick={handleStoryboardClick} onGifClick={handleGifClick} onSmartCropClick={handleSmartCropClick} />

      {showWizard && (
        <ExtractionWizard
          videoDuration={videoInfo.duration}
          videoFps={videoInfo.fps}
          totalFrames={videoInfo.totalFrames}
          onExtract={handleExtract}
          isExtracting={isExtracting}
          extractionProgress={extractionProgress}
          onClose={() => setShowWizard(false)}
        />
      )}

      <DownloadConfigDialog
        isOpen={showDownloadDialog}
        onClose={() => setShowDownloadDialog(false)}
        onDownload={handleDownloadSelectedWithConfig}
        defaultFileName={`selected_frames_${selectedIds.size}`}
        isBatch={true}
        frameCount={selectedIds.size}
      />

      <LongImageConfigDialog
        isOpen={showLongImageDialog}
        onClose={() => setShowLongImageDialog(false)}
        onGenerate={handleGenerateLongImage}
        frames={longImageFrames}
        videoFileName={videoFile?.name || 'video'}
      />

      <SmartSelectDialog
        isOpen={showSmartSelect}
        onClose={() => setShowSmartSelect(false)}
        frames={frames}
        onApply={(mode, ids) => {
          if (mode === 'merge') {
            setSelectedIds((prev) => new Set([...prev, ...ids]));
          } else {
            setSelectedIds(ids);
          }
        }}
      />

      <StoryboardDialog
        isOpen={showStoryboard}
        onClose={() => setShowStoryboard(false)}
        frames={longImageFrames}
        videoFileName={videoFile?.name || 'video'}
      />

      <GifDialog
        isOpen={showGif}
        onClose={() => setShowGif(false)}
        frames={longImageFrames}
        videoFileName={videoFile?.name || 'video'}
      />

      <SmartCropDialog
        isOpen={showSmartCrop}
        onClose={() => setShowSmartCrop(false)}
        frames={longImageFrames}
        videoFileName={videoFile?.name || 'video'}
      />

      <canvas ref={canvasRef} className="canvas-hidden" />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;