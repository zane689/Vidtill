import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Camera,
  Sparkles,
  CheckCircle2,
  Share2,
  Check,
  Globe
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { createBlogT } from '../i18n/blogScope';
import { FeedbackDialog } from './FeedbackDialog';

interface BlogArticleProps {
  slug: string;
  onNavigate: (page: string, articleSlug?: string) => void;
}

interface ArticleContent {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  readTime: string;
  category: string;
  keywords: string[];
  content: React.ReactNode;
}

const articleContents: Record<string, ArticleContent> = {
  'how-to-extract-frames-from-video-free-2025': {
    slug: 'how-to-extract-frames-from-video-free-2025',
    title: 'How to Extract Frames from Video for Free',
    date: '2025-01-15',
    updated: '2026-12-30',
    readTime: '8 min read',
    category: 'Tutorial',
    keywords: ['video frame extraction', 'free tools', 'screenshots', 'video to images'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          Extracting frames from videos has become an essential skill for content creators, designers, and anyone working with visual media. Whether you need a perfect screenshot from a movie, frames for AI training data, or images for your design projects, this comprehensive guide will show you exactly how to extract frames from any video for free in 2026.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Why Extract Frames from Videos?</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Video frame extraction serves numerous purposes across different industries:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            'Content Creation: Capture perfect moments for thumbnails, social media posts, or blog illustrations',
            'Design Projects: Extract high-quality images for presentations, mockups, or creative compositions',
            'AI & Machine Learning: Build training datasets with diverse visual data',
            'Documentation: Create step-by-step visual guides from tutorial videos',
            'Archiving: Preserve specific moments from important footage'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 1: Using Vidtill (Browser-Based)</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Vidtill offers the easiest way to extract frames without installing any software. Here's how:
        </p>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <ol className="space-y-4">
            {[
              'Navigate to Vidtill and click "Start Extracting"',
              'Upload your video file (supports MP4, MOV, AVI, WebM formats)',
              'Use the extraction wizard to choose your preferred method:',
              '  • Time Interval: Extract frames every X seconds',
              '  • Frame Interval: Extract every Nth frame',
              '  • Fixed FPS: Extract at a specific frame rate',
              '  • Precise Mode: Select exact timestamps',
              'Preview and select the frames you want to keep',
              'Download as individual images or ZIP archive'
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300">
                <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 2: VLC Media Player</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          VLC is a powerful free option for desktop users:
        </p>
        <ol className="space-y-3 mb-6 text-zinc-300">
          <li>1. Open your video in VLC</li>
          <li>2. Go to Tools → Preferences → Video</li>
          <li>3. Set "Video Snapshots" directory</li>
          <li>4. Use Shift+S to capture frames manually</li>
          <li>5. Or use the command line for batch extraction</li>
        </ol>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 3: FFmpeg (Command Line)</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          For advanced users, FFmpeg provides maximum control:
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-6 font-mono text-sm">
          <code className="text-amber-400">
            ffmpeg -i input.mp4 -vf "fps=1" output_%04d.png
          </code>
          <p className="text-zinc-500 mt-2 text-xs">Extracts 1 frame per second</p>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Tips for Best Results</h2>
        <ul className="space-y-3 mb-6">
          {[
            'Choose the right format: PNG for quality, JPG for smaller files',
            'Match extraction rate to your needs: 1 fps for overview, 30 fps for smooth sequences',
            'Consider video resolution: Higher resolution = better frame quality',
            'Use batch processing for multiple videos',
            'Organize frames with consistent naming conventions'
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Is video frame extraction legal?</h3>
            <p className="text-zinc-400 text-sm">Yes, for personal use and content you own. Always respect copyright laws when using extracted frames.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">What's the best free tool for beginners?</h3>
            <p className="text-zinc-400 text-sm">Vidtill is recommended for beginners due to its intuitive interface and no installation requirement.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Can I extract frames from any video format?</h3>
            <p className="text-zinc-400 text-sm">Most modern tools support MP4, MOV, AVI, and WebM. For rare formats, convert first using HandBrake.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Ready to Start Extracting?</h3>
          <p className="text-zinc-300 mb-4">
            Try Vidtill's free video frame extractor now. No registration required, works entirely in your browser, and keeps your videos private.
          </p>
          <a href="/" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors">
            <Camera className="w-5 h-5" />
            <span>Launch Vidtill Frame Extractor →</span>
          </a>
        </div>
      </>
    )
  },
  'best-free-video-frame-extractor-tools': {
    slug: 'best-free-video-frame-extractor-tools',
    title: 'Best Free Video Frame Extractor Tools',
    date: '2025-01-12',
    updated: '2026-12-28',
    readTime: '10 min read',
    category: 'Comparison',
    keywords: ['frame extractor', 'video tools', 'free software', 'comparison'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          With so many video frame extraction tools available, choosing the right one can be overwhelming. We've tested and compared the best free options available today to help you find the perfect tool for your needs.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Top 5 Free Video Frame Extractors</h2>

        <div className="space-y-6 mb-8">
          {/* Tool 1 */}
          <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white">1. Vidtill</h3>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">Best Overall</span>
            </div>
            <p className="text-zinc-300 mb-3">Browser-based tool with no installation required. Perfect for quick extractions with privacy in mind.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Browser-based', 'No upload', 'Multiple formats', 'Batch processing'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-emerald-400">✓ Pros:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• No software installation</li>
                  <li>• Complete privacy (local processing)</li>
                  <li>• Intuitive interface</li>
                </ul>
              </div>
              <div>
                <span className="text-rose-400">✗ Cons:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Requires modern browser</li>
                  <li>• Limited by RAM for large files</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tool 2 */}
          <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white">2. VLC Media Player</h3>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">Best Desktop</span>
            </div>
            <p className="text-zinc-300 mb-3">The Swiss Army knife of media players also excels at frame extraction.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Cross-platform', 'Format support', 'Command line', 'Reliable'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-emerald-400">✓ Pros:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Supports virtually all formats</li>
                  <li>• Completely free and open source</li>
                  <li>• No internet required</li>
                </ul>
              </div>
              <div>
                <span className="text-rose-400">✗ Cons:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Manual extraction only</li>
                  <li>• Steep learning curve</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tool 3 */}
          <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white">3. FFmpeg</h3>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold">Best for Power Users</span>
            </div>
            <p className="text-zinc-300 mb-3">The industry standard for video processing with unmatched flexibility.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Command line', 'Scriptable', 'Professional', 'Lightning fast'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-emerald-400">✓ Pros:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Maximum control and options</li>
                  <li>• Batch processing capabilities</li>
                  <li>• Extremely fast</li>
                </ul>
              </div>
              <div>
                <span className="text-rose-400">✗ Cons:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Command line only</li>
                  <li>• Complex syntax</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tool 4 */}
          <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white">4. VirtualDub</h3>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold">Best for AVI</span>
            </div>
            <p className="text-zinc-300 mb-3">Classic video processing tool with excellent frame extraction features.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Windows', 'AVI specialist', 'Filters', 'Lightweight'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-emerald-400">✓ Pros:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Excellent for AVI files</li>
                  <li>• Video filtering options</li>
                  <li>• Very lightweight</li>
                </ul>
              </div>
              <div>
                <span className="text-rose-400">✗ Cons:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Windows only</li>
                  <li>• Dated interface</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tool 5 */}
          <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white">5. HandBrake</h3>
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold">Best Converter</span>
            </div>
            <p className="text-zinc-300 mb-3">Primarily a video converter, but includes frame extraction capabilities.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Transcoder', 'Presets', 'Cross-platform', 'Open source'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-emerald-400">✓ Pros:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Excellent conversion options</li>
                  <li>• User-friendly interface</li>
                  <li>• Regular updates</li>
                </ul>
              </div>
              <div>
                <span className="text-rose-400">✗ Cons:</span>
                <ul className="text-zinc-400 mt-1 space-y-1">
                  <li>• Not designed for frame extraction</li>
                  <li>• Limited extraction options</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Comparison Table</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-700">
                <th className="text-left py-3 px-4 text-zinc-400 font-medium">Tool</th>
                <th className="text-center py-3 px-4 text-zinc-400 font-medium">Ease of Use</th>
                <th className="text-center py-3 px-4 text-zinc-400 font-medium">Speed</th>
                <th className="text-center py-3 px-4 text-zinc-400 font-medium">Features</th>
                <th className="text-center py-3 px-4 text-zinc-400 font-medium">Best For</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              <tr className="border-b border-zinc-800">
                <td className="py-3 px-4 font-medium text-white">Vidtill</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★★</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★☆</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★☆</td>
                <td className="text-center py-3 px-4">Quick extractions</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="py-3 px-4 font-medium text-white">VLC</td>
                <td className="text-center py-3 px-4 text-amber-400">★★★☆☆</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★☆</td>
                <td className="text-center py-3 px-4 text-amber-400">★★★☆☆</td>
                <td className="text-center py-3 px-4">Desktop users</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="py-3 px-4 font-medium text-white">FFmpeg</td>
                <td className="text-center py-3 px-4 text-rose-400">★★☆☆☆</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★★</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★★</td>
                <td className="text-center py-3 px-4">Power users</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="py-3 px-4 font-medium text-white">VirtualDub</td>
                <td className="text-center py-3 px-4 text-amber-400">★★★☆☆</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★☆</td>
                <td className="text-center py-3 px-4 text-amber-400">★★★☆☆</td>
                <td className="text-center py-3 px-4">AVI files</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">HandBrake</td>
                <td className="text-center py-3 px-4 text-emerald-400">★★★★☆</td>
                <td className="text-center py-3 px-4 text-amber-400">★★★☆☆</td>
                <td className="text-center py-3 px-4 text-amber-400">★★☆☆☆</td>
                <td className="text-center py-3 px-4">Conversion + extraction</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Our Recommendation</h2>
        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mb-6">
          <p className="text-zinc-300 leading-relaxed">
            For most users, we recommend starting with <strong className="text-white">Vidtill</strong> for its ease of use and privacy-focused approach. If you need more advanced features or work offline regularly, <strong className="text-white">VLC</strong> or <strong className="text-white">FFmpeg</strong> are excellent choices.
          </p>
        </div>

        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Try Vidtill Now</h3>
          <p className="text-zinc-300 mb-4">
            Experience the easiest way to extract frames from your videos. No installation, no upload, 100% free.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-400 hover:to-orange-400 transition-all duration-300">
            <Camera className="w-5 h-5" />
            <span>Start Extracting Frames</span>
          </a>
        </div>
      </>
    )
  },
  'how-to-use-vidtill-for-video-screenshots': {
    slug: 'how-to-use-vidtill-for-video-screenshots',
    title: 'How to Use Vidtill for Video Screenshots',
    date: '2025-01-10',
    updated: '2026-12-26',
    readTime: '6 min read',
    category: 'Guide',
    keywords: ['Vidtill', 'video screenshots', 'tutorial', 'how-to'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          Vidtill is designed to make video frame extraction as simple as possible. This comprehensive guide will walk you through every feature and help you get the most out of this free tool.
        </p>

        <p className="text-zinc-300 leading-relaxed mb-6">
          Looking specifically for a <a href="/video-to-images" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">video to images converter</a>? We have a dedicated page for JPG, PNG, WebP and video screenshots that walks through the exact workflow.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Getting Started</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Vidtill runs entirely in your browser, which means:
        </p>
        <ul className="space-y-2 mb-6">
          {[
            'No software installation required',
            'Your videos never leave your computer',
            'Works on Windows, Mac, and Linux',
            'No registration or account needed'
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Step-by-Step Guide</h2>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">1. Upload Your Video</h3>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Click the upload area or drag and drop your video file. Vidtill supports MP4, MOV, AVI, and WebM formats up to 2GB.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">2. Choose Extraction Mode</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { title: 'Time Interval', desc: 'Extract frames every X seconds', icon: '⏱️' },
            { title: 'Frame Interval', desc: 'Extract every Nth frame', icon: '🎞️' },
            { title: 'Fixed FPS', desc: 'Extract at specific frame rate', icon: '📊' },
            { title: 'Precise', desc: 'Select exact timestamps', icon: '🎯' }
          ].map((mode, i) => (
            <div key={i} className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
              <div className="text-2xl mb-2">{mode.icon}</div>
              <h4 className="font-semibold text-white mb-1">{mode.title}</h4>
              <p className="text-sm text-zinc-400">{mode.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">3. Preview and Select</h3>
        <p className="text-zinc-300 leading-relaxed mb-4">
          After extraction, you'll see all frames in a grid. Click to select multiple frames, or use the selection bar to manage your choices.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">4. Download Options</h3>
        <ul className="space-y-3 mb-6">
          {[
            'Individual downloads: Save frames one by one',
            'Batch ZIP: Download all selected frames as a ZIP file',
            'Long image: Combine 3-9 frames into a cinematic strip',
            'Format options: PNG, JPG, WebP with quality control'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Pro Tips</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border-l-4 border-amber-500">
            <h4 className="font-semibold text-white mb-2">Keyboard Shortcuts</h4>
            <p className="text-zinc-400 text-sm">Space: Play/Pause | Arrow keys: Navigate frames | Delete: Remove selected</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border-l-4 border-amber-500">
            <h4 className="font-semibold text-white mb-2">Best Quality Settings</h4>
            <p className="text-zinc-400 text-sm">Use PNG for maximum quality, JPG 90%+ for web use, WebP for best compression</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border-l-4 border-amber-500">
            <h4 className="font-semibold text-white mb-2">Large Video Handling</h4>
            <p className="text-zinc-400 text-sm">For videos over 500MB, extract in smaller segments to avoid browser memory limits</p>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Troubleshooting</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h4 className="font-semibold text-white mb-2">Video won't load?</h4>
            <p className="text-zinc-400 text-sm">Ensure your video is in a supported format (MP4, MOV, AVI, WebM). Try re-encoding with HandBrake if issues persist.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h4 className="font-semibold text-white mb-2">Extraction is slow?</h4>
            <p className="text-zinc-400 text-sm">Close other browser tabs and applications. For faster extraction, use the frame interval mode with larger intervals.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h4 className="font-semibold text-white mb-2">Browser crashes?</h4>
            <p className="text-zinc-400 text-sm">Your video may be too large. Try extracting shorter segments or use a desktop tool like VLC for very large files.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Ready to Try Vidtill?</h3>
          <p className="text-zinc-300 mb-4">
            Start extracting frames from your videos in seconds. No registration required.
          </p>
          <a href="/" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors">
            <Camera className="w-5 h-5" />
            <span>Launch Vidtill Now →</span>
          </a>
        </div>
      </>
    )
  },
  'why-local-processing-better-for-privacy': {
    slug: 'why-local-processing-better-for-privacy',
    title: 'Why Local Processing Is Better for Privacy',
    date: '2025-01-08',
    updated: '2026-12-24',
    readTime: '7 min read',
    category: 'Privacy',
    keywords: ['privacy', 'local processing', 'security', 'data protection'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          In an era where data privacy concerns are at an all-time high, understanding how your video processing tools handle your data is crucial. This article explores why browser-based, local processing is the gold standard for privacy-conscious users.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">The Privacy Problem with Cloud Processing</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Most online video tools require you to upload your files to remote servers. This creates several privacy risks:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            'Your videos are stored on third-party servers, often in different countries',
            'Processing happens on shared infrastructure with other users',
            'Data retention policies may keep your files longer than expected',
            'Potential for data breaches or unauthorized access',
            'Your content may be used to train AI models without consent',
            'Metadata and usage patterns are typically logged and analyzed'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <span className="w-6 h-6 bg-rose-500/20 rounded-full flex items-center justify-center text-rose-400 text-sm flex-shrink-0">✗</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">How Local Processing Works</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Browser-based local processing tools like Vidtill operate entirely differently:
        </p>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📁</span>
              </div>
              <h4 className="font-semibold text-white mb-2">1. Select</h4>
              <p className="text-sm text-zinc-400">You select a video from your device</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💻</span>
              </div>
              <h4 className="font-semibold text-white mb-2">2. Process</h4>
              <p className="text-sm text-zinc-400">Processing happens in your browser</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⬇️</span>
              </div>
              <h4 className="font-semibold text-white mb-2">3. Download</h4>
              <p className="text-sm text-zinc-400">Results saved directly to your device</p>
            </div>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Key Privacy Benefits</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-gradient-to-r from-emerald-500/10 to-transparent rounded-lg p-4 border-l-4 border-emerald-500">
            <h4 className="font-semibold text-white mb-2">Zero Upload</h4>
            <p className="text-zinc-400 text-sm">Your video never leaves your computer. No internet upload means no server storage, no transmission risks, and no third-party access.</p>
          </div>
          <div className="bg-gradient-to-r from-emerald-500/10 to-transparent rounded-lg p-4 border-l-4 border-emerald-500">
            <h4 className="font-semibold text-white mb-2">No Data Retention</h4>
            <p className="text-zinc-400 text-sm">Since nothing is uploaded, there's nothing to retain. Your data exists only in your browser's temporary memory and is cleared when you close the tab.</p>
          </div>
          <div className="bg-gradient-to-r from-emerald-500/10 to-transparent rounded-lg p-4 border-l-4 border-emerald-500">
            <h4 className="font-semibold text-white mb-2">No Account Required</h4>
            <p className="text-zinc-400 text-sm">Local processing tools don't need your email, name, or any personal information. You're completely anonymous.</p>
          </div>
          <div className="bg-gradient-to-r from-emerald-500/10 to-transparent rounded-lg p-4 border-l-4 border-emerald-500">
            <h4 className="font-semibold text-white mb-2">Transparent Operation</h4>
            <p className="text-zinc-400 text-sm">Open-source local tools let you verify exactly what code is running. No hidden data collection or tracking.</p>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Use Cases Requiring Maximum Privacy</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Local processing is essential for:
        </p>
        <ul className="space-y-2 mb-6">
          {[
            'Legal professionals working with sensitive evidence footage',
            'Medical practitioners handling patient video records',
            'Journalists protecting source materials',
            'Businesses processing confidential training videos',
            'Individuals with personal family videos',
            'Researchers with unpublished study footage'
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Technical Deep Dive</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Modern browsers support powerful APIs that enable local video processing:
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-6">
          <ul className="space-y-2 text-sm text-zinc-400 font-mono">
            <li>• File API: Direct file access without upload</li>
            <li>• Canvas API: Frame rendering and image generation</li>
            <li>• WebCodecs: Hardware-accelerated video decoding</li>
            <li>• Web Workers: Background processing without blocking UI</li>
            <li>• IndexedDB: Local temporary storage</li>
          </ul>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">How to Verify a Tool is Truly Local</h2>
        <ol className="space-y-3 mb-6">
          {[
            'Check if the tool works offline after initial load',
            'Monitor network traffic - local tools show minimal data transfer',
            'Review the privacy policy for upload mentions',
            'Check if account creation is required',
            'Look for open-source code that can be audited'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>

        <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-xl p-6 border border-emerald-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Experience True Privacy with Vidtill</h3>
          <p className="text-zinc-300 mb-4">
            Vidtill processes everything locally in your browser. Your videos never touch our servers, and no account is required. Try it now and experience privacy-first video frame extraction.
          </p>
          <a href="/" className="inline-flex items-center gap-2 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
            <span>Try Vidtill's Private Frame Extractor →</span>
          </a>
        </div>
      </>
    )
  },
  'frame-extraction-for-ai-datasets-design': {
    slug: 'frame-extraction-for-ai-datasets-design',
    title: 'Frame Extraction for AI Datasets & Design',
    date: '2025-01-05',
    updated: '2026-12-22',
    readTime: '9 min read',
    category: 'Professional',
    keywords: ['AI datasets', 'machine learning', 'design', 'frame extraction'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          Video frame extraction has become an essential technique for AI practitioners and designers alike. Whether you're building training datasets for computer vision models or sourcing assets for creative projects, understanding professional frame extraction workflows can dramatically improve your results.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Frame Extraction for AI & Machine Learning</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Quality training data is the foundation of successful AI models. Video frames offer several advantages over static image collections:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            'Temporal diversity: Capture objects in various positions and states',
            'Natural variation: Real-world lighting, angles, and contexts',
            'Cost efficiency: One video can yield thousands of training images',
            'Consistency: Same scene conditions across multiple frames',
            'Scalability: Easy to generate large datasets quickly'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Best Practices for AI Dataset Creation</h2>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">1. Frame Selection Strategy</h3>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">✓ Do</h4>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>• Extract at 1-5 fps for object detection</li>
                <li>• Include diverse scenes and conditions</li>
                <li>• Maintain aspect ratio consistency</li>
                <li>• Capture multiple object orientations</li>
                <li>• Include negative examples</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-rose-400 mb-2">✗ Don't</h4>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>• Extract too many similar frames</li>
                <li>• Use heavily compressed source videos</li>
                <li>• Ignore class balance</li>
                <li>• Forget augmentation opportunities</li>
                <li>• Overlook annotation requirements</li>
              </ul>
            </div>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">2. Quality Considerations</h3>
        <p className="text-zinc-300 leading-relaxed mb-4">
          For AI training, image quality directly impacts model performance:
        </p>
        <ul className="space-y-2 mb-6">
          {[
            'Resolution: Minimum 640x480 for most applications, higher for detail-critical tasks',
            'Format: PNG for lossless quality, JPG 95%+ if file size is a concern',
            'Compression: Avoid double compression - extract from highest quality source',
            'Artifacts: Check for motion blur and compression artifacts',
            'Consistency: Maintain uniform quality across the dataset'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Frame Extraction for Design Workflows</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Designers use video frames for various creative purposes:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { title: 'Mood Boards', desc: 'Capture color palettes and visual styles from films', icon: '🎨' },
            { title: 'Reference Sheets', desc: 'Study motion, poses, and compositions', icon: '📋' },
            { title: 'Texture Sources', desc: 'Extract organic textures and patterns', icon: '🖼️' },
            { title: 'Storyboarding', desc: 'Build sequences from video references', icon: '🎬' },
            { title: 'Social Content', desc: 'Create engaging stills from video content', icon: '📱' },
            { title: 'Presentation Assets', desc: 'High-quality visuals for decks', icon: '📊' }
          ].map((use, i) => (
            <div key={i} className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
              <div className="text-2xl mb-2">{use.icon}</div>
              <h4 className="font-semibold text-white mb-1">{use.title}</h4>
              <p className="text-sm text-zinc-400">{use.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Professional Workflow Tips</h2>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">Organizing Extracted Frames</h3>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-6 font-mono text-sm">
          <p className="text-zinc-500 mb-2"># Recommended folder structure:</p>
          <code className="text-amber-400">
            project_name/<br/>
            ├── raw_frames/<br/>
            │   ├── scene_01/<br/>
            │   ├── scene_02/<br/>
            │   └── ...<br/>
            ├── selected/<br/>
            │   ├── for_training/<br/>
            │   └── for_design/<br/>
            └── annotations/<br/>
          </code>
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-white mt-6 mb-3">Naming Conventions</h3>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Consistent naming helps with organization and automation:
        </p>
        <ul className="space-y-2 mb-6 text-zinc-300">
          <li><code className="bg-zinc-800 px-2 py-1 rounded text-amber-400">project_scene_frame_0001.png</code> - Sequential numbering</li>
          <li><code className="bg-zinc-800 px-2 py-1 rounded text-amber-400">class_video_timestamp.jpg</code> - Timestamp-based</li>
          <li><code className="bg-zinc-800 px-2 py-1 rounded text-amber-400">YYYYMMDD_description_001.png</code> - Date-based</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Tools for Professional Workflows</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h4 className="font-semibold text-white mb-2">For AI Datasets</h4>
            <p className="text-zinc-400 text-sm mb-2">Vidtill + Python scripts for batch processing and augmentation</p>
            <div className="flex flex-wrap gap-2">
              {['Vidtill', 'Python', 'OpenCV', 'Albumentations'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-500">{tag}</span>
              ))}
            </div>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h4 className="font-semibold text-white mb-2">For Design Work</h4>
            <p className="text-zinc-400 text-sm mb-2">Vidtill for extraction + Adobe CC/Figma for design work</p>
            <div className="flex flex-wrap gap-2">
              {['Vidtill', 'Photoshop', 'Figma', 'After Effects'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-500">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Advanced Techniques</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-gradient-to-r from-purple-500/10 to-transparent rounded-lg p-4 border-l-4 border-purple-500">
            <h4 className="font-semibold text-white mb-2">Scene Detection</h4>
            <p className="text-zinc-400 text-sm">Use scene change detection to automatically extract representative frames from each scene, ensuring dataset diversity.</p>
          </div>
          <div className="bg-gradient-to-r from-blue-500/10 to-transparent rounded-lg p-4 border-l-4 border-blue-500">
            <h4 className="font-semibold text-white mb-2">Smart Sampling</h4>
            <p className="text-zinc-400 text-sm">Instead of fixed intervals, use motion-based sampling to capture more frames during action and fewer during static scenes.</p>
          </div>
          <div className="bg-gradient-to-r from-amber-500/10 to-transparent rounded-lg p-4 border-l-4 border-amber-500">
            <h4 className="font-semibold text-white mb-2">Batch Augmentation</h4>
            <p className="text-zinc-400 text-sm">Apply rotations, flips, and color adjustments to extracted frames to artificially expand your dataset.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Start Your Professional Workflow</h3>
          <p className="text-zinc-300 mb-4">
            Vidtill provides the precise control needed for professional frame extraction. Extract at exact intervals, maintain quality, and export in formats ready for your AI or design pipeline.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-400 hover:to-orange-400 transition-all duration-300">
            <span>Try Vidtill for Professional Use</span>
          </a>
        </div>
      </>
    )
  },

  'how-to-convert-video-to-gif': {
    slug: 'how-to-convert-video-to-gif',
    title: 'How to Convert Video to GIF: The Complete Guide (2026)',
    date: '2026-12-18',
    readTime: '11 min read',
    category: 'Tutorial',
    keywords: ['video to gif', 'convert video to gif', 'gif maker from video', 'mp4 to gif'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          GIFs are still everywhere — in Slack threads, GitHub issues, product docs, and social media replies. They loop automatically, need no player, and say in two seconds what a paragraph cannot. If you have a video clip and want to turn it into a GIF, this guide walks through every reliable method in 2026, including the fastest one that never uploads your file anywhere.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Why Convert a Video to a GIF at All?</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          A short MP4 and a GIF may look identical, but they behave very differently. Understanding the tradeoff helps you pick the right format before you spend time converting.
        </p>
        <ul className="space-y-3 mb-6">
          {[
            'Autoplay everywhere: GIFs animate in browsers, chat apps, and forums without a video player or a click.',
            'Universal support: they work in almost every messaging app, ticket system, and markdown renderer.',
            'No audio needed: GIFs drop sound entirely, which is exactly what you want for a quick visual demo.',
            'Easy to embed: a single image URL is all it takes — no hosting a media file or dealing with codecs.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-zinc-300 leading-relaxed mb-6">
          The cost is file size. A GIF can be many times larger than an equivalent MP4, and its color palette is limited to 256 colors. For short clips under a few seconds, that tradeoff is usually fine.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 1: Convert Video to GIF in Your Browser with Vidtill</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          This is the quickest route and the only one here that keeps your clip on your own machine. Everything runs inside the browser — the video is decoded locally, so nothing is uploaded to a server.
        </p>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <ol className="space-y-4">
            {[
              'Open Vidtill and load your MP4, MOV, AVI, or WebM file.',
              'Choose the frame interval or time range that covers the moment you want to animate.',
              'Extract the frames, then preview and select the ones to include. You need at least two frames.',
              'Open the GIF / animated WebP export, pick your output width (240, 360, 480, or 720 px), and set the loop.',
              'Encode and download the finished animation.'
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300">
                <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-zinc-300 leading-relaxed mb-6">
          Two honest caveats worth knowing up front. First, GIF output width tops out at 720 px, which is ample for chat and docs but not for full-screen playback. Second, the encoder is powered by FFmpeg compiled to WebAssembly: the first time you use it, the browser downloads roughly 30 MB of engine code. Later exports are instant because it is cached.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 2: FFmpeg from the Command Line</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          If you are comfortable in a terminal, FFmpeg gives you the best control over palette and dithering. The two-pass palette approach produces noticeably cleaner colors than a single-pass conversion:
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-3 font-mono text-sm overflow-x-auto">
          <code className="text-amber-400 block whitespace-pre">{'ffmpeg -i input.mp4 -vf "fps=12,scale=480:-1:flags=lanczos,palettegen" palette.png\nffmpeg -i input.mp4 -i palette.png -filter_complex "fps=12,scale=480:-1:flags=lanczos[x];[x][1:v]paletteuse" output.gif'}</code>
        </div>
        <p className="text-zinc-500 text-xs mb-6">Change fps to control smoothness and scale to control width. Higher values mean larger files.</p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 3: Desktop Software</h2>
        <p className="text-zinc-300 leading-relaxed mb-6">
          VLC can export a video to GIF through Media → Convert/Save, though quality control is limited. Photoshop offers frame-by-frame control if you already own it. Both are fine for occasional use, but neither is as fast as a browser tool for a one-off conversion.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Choosing the Right GIF Settings</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Three settings do almost all the work. Use this as a starting point and adjust by eye:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm text-left border border-zinc-700 rounded-xl overflow-hidden">
            <thead className="bg-zinc-800/80 text-zinc-200">
              <tr><th className="p-3 font-semibold">Goal</th><th className="p-3 font-semibold">Width</th><th className="p-3 font-semibold">Frames / sec</th><th className="p-3 font-semibold">Result</th></tr>
            </thead>
            <tbody className="text-zinc-300 divide-y divide-zinc-800">
              <tr><td className="p-3">Chat reaction</td><td className="p-3">240–360 px</td><td className="p-3">8–12</td><td className="p-3">Tiny, loads instantly</td></tr>
              <tr><td className="p-3">Bug demo in an issue</td><td className="p-3">480 px</td><td className="p-3">10–15</td><td className="p-3">Readable UI text</td></tr>
              <tr><td className="p-3">Doc illustration</td><td className="p-3">720 px</td><td className="p-3">12–20</td><td className="p-3">Sharp but heavier</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Common Problems and How to Fix Them</h2>
        <ul className="space-y-3 mb-6">
          {[
            'GIF is too large: trim the clip shorter, drop the frame rate, or reduce width before encoding.',
            'Colors look banded: convert with a generated palette (the two-pass FFmpeg method above) instead of a direct conversion.',
            'Animation stutters: your source frame rate was below the GIF frame rate. Record at a higher FPS or extract more frames.',
            'Loop feels too fast: add duplicate frames or lower the playback speed in your editor before export.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">When a GIF Is the Wrong Choice</h2>
        <p className="text-zinc-300 leading-relaxed mb-6">
          If your clip is longer than about ten seconds, contains smooth camera motion, or needs sound, use an MP4 or an animated WebP instead. Animated WebP keeps similar visual quality at a fraction of the size and is supported by all modern browsers. Vidtill can export either format from the same extracted frames, so it is worth trying both before you settle.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Can I convert a video to GIF without uploading it?</h3>
            <p className="text-zinc-400 text-sm">Yes. Browser-based tools like Vidtill decode and encode locally, so your video never leaves your device.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">What is the maximum GIF width?</h3>
            <p className="text-zinc-400 text-sm">Vidtill offers up to 720 px, which covers chat, email, and documentation use cases.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Why does the first export take longer?</h3>
            <p className="text-zinc-400 text-sm">The FFmpeg WebAssembly engine (~30 MB) is downloaded and compiled once, then cached for future exports.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">How many frames do I need?</h3>
            <p className="text-zinc-400 text-sm">At least two. For a smooth loop, aim for 10–20 frames per second of animation.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Turn Your Clip into a GIF</h3>
          <p className="text-zinc-300 mb-4">
            Extract the frames you need and export them as a looping GIF or animated WebP — entirely in your browser, with no upload and no watermark.
          </p>
          <a href="/app" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors">
            <Camera className="w-5 h-5" />
            <span>Open Vidtill →</span>
          </a>
        </div>
      </>
    )
  },

  'mp4-to-jpg-convert-video-frames-to-images': {
    slug: 'mp4-to-jpg-convert-video-frames-to-images',
    title: 'MP4 to JPG: How to Convert Video Frames to Images',
    date: '2026-12-17',
    readTime: '9 min read',
    category: 'Guide',
    keywords: ['mp4 to jpg', 'mp4 to png', 'video to jpg', 'video to images'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          Need a still image from a video? Whether you are pulling a thumbnail, capturing a frame for a slide deck, or turning a clip into a set of screenshots, converting MP4 to JPG or PNG is a common job. Here are the reliable ways to do it in 2026, with no quality guesswork.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">JPG, PNG, or WebP: Pick First</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          The format you choose affects quality and file size more than the conversion method does:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            'JPG — smallest files, ideal for photos, thumbnails, and anything you email or upload in bulk. Lossy compression.',
            'PNG — lossless, preserves sharp text and flat colors. Best for UI screenshots and images you will edit later.',
            'WebP — modern compression, smaller than JPG at similar quality. Supported by all current browsers.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-zinc-300 leading-relaxed mb-6">
          A practical rule: use JPG for photorealistic frames, PNG when text or line art must stay crisp, and WebP when you want the best size-to-quality ratio.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 1: Convert MP4 to JPG in the Browser</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          For most people this is the fastest path. Vidtill runs entirely in your browser, so your video is decoded locally and never uploaded.
        </p>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <ol className="space-y-4">
            {[
              'Load your MP4, MOV, AVI, or WebM file.',
              'Pick an extraction mode: time interval, frame interval, fixed FPS, keyframes, a time range, or precise timestamps.',
              'Preview the extracted frames and keep the ones you want.',
              'Choose JPG, PNG, or WebP as the output format.',
              'Download a single image or the whole selection as a ZIP archive.'
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300">
                <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-zinc-300 leading-relaxed mb-6">
          The part that saves time is precision. Instead of scrubbing a player and screenshotting by hand, you can ask for one frame every second, or name the exact timestamps you need. Frames come out numbered in order, which matters when they feed into a workflow. If this is all you need, the dedicated <a href="/video-to-images" className="text-amber-400 hover:text-amber-300">video to images page</a> goes straight to the point.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 2: FFmpeg (One Frame or Many)</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          For a single frame at a known timestamp:
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-3 font-mono text-sm overflow-x-auto">
          <code className="text-amber-400 block whitespace-pre">{'ffmpeg -ss 00:00:12 -i input.mp4 -frames:v 1 frame.jpg'}</code>
        </div>
        <p className="text-zinc-300 leading-relaxed mb-3">For a batch of frames at one per second:</p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-6 font-mono text-sm overflow-x-auto">
          <code className="text-amber-400 block whitespace-pre">{'ffmpeg -i input.mp4 -vf "fps=1" frame_%04d.png'}</code>
        </div>
        <p className="text-zinc-500 text-xs mb-6">Put -ss before -i for fast seeking. Swap the extension to .png for lossless output.</p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 3: VLC Snapshot</h2>
        <p className="text-zinc-300 leading-relaxed mb-6">
          VLC can save the current frame with Shift+S (Windows/Linux) or Cmd+Alt+S (macOS). Snapshots land in your configured picture folder. It is fine for a handful of stills, but there is no batch mode and no timestamp control, so it gets tedious quickly.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Getting Quality and File Size Right</h2>
        <ul className="space-y-3 mb-6">
          {[
            'Extract from the highest-resolution source you have — you cannot add detail later.',
            'For JPG, a quality setting around 85–90 is the sweet spot for most frames.',
            'Keep PNG for anything with text; JPG compression makes small labels look fuzzy.',
            'Do not upscale frames after extraction. The result is a bigger file with no extra information.',
            'Download a ZIP when working with dozens of frames to keep them organized.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Common Use Cases</h2>
        <p className="text-zinc-300 leading-relaxed mb-6">
          Content creators pull thumbnails from their own footage. Teachers turn tutorial videos into step-by-step handouts. Designers grab reference frames for mood boards. Developers capture a bug from a screen recording to attach to a ticket. In each case the workflow is the same: extract the exact frame, export in a sensible format, and move on.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">What video formats can I convert to JPG?</h3>
            <p className="text-zinc-400 text-sm">MP4, MOV, AVI, and WebM are supported in most modern tools, including Vidtill.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Is there a file size limit?</h3>
            <p className="text-zinc-400 text-sm">Browser-based tools typically handle files up to around 2 GB, depending on your device memory.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Will my video be uploaded?</h3>
            <p className="text-zinc-400 text-sm">Not with a local, browser-based tool. Decoding and export happen on your device.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Can I extract many frames at once?</h3>
            <p className="text-zinc-400 text-sm">Yes — use an interval or FPS mode and download the selection as a ZIP.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Convert MP4 to Images Now</h3>
          <p className="text-zinc-300 mb-4">
            Pull frames at exact timestamps and export them as JPG, PNG, or WebP — locally in your browser, with no upload.
          </p>
          <a href="/video-to-images" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors">
            <Camera className="w-5 h-5" />
            <span>Try video to images →</span>
          </a>
        </div>
      </>
    )
  },

  'how-to-create-a-video-storyboard': {
    slug: 'how-to-create-a-video-storyboard',
    title: 'How to Create a Video Storyboard from Any Video',
    date: '2026-12-16',
    readTime: '8 min read',
    category: 'Tutorial',
    keywords: ['video storyboard', 'storyboard maker', 'video contact sheet', 'film storyboard'],
    content: (
      <>
        <p className="text-lg text-zinc-300 leading-relaxed mb-6">
          A storyboard turns a moving video into a single grid of still frames — a contact sheet you can scan at a glance. Filmmakers use them to plan shots, editors use them to review a rough cut, and marketers use them to map out a social series. Here is how to make one from any video, without installing software.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">What Is a Video Storyboard?</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Traditionally a storyboard is a sequence of hand-drawn panels showing each shot. The modern version is generated from the video itself: a tool samples frames at even intervals and arranges them into a grid, often with timestamps. That grid is also called a contact sheet — a term borrowed from film editing.
        </p>
        <p className="text-zinc-300 leading-relaxed mb-6">
          The result is one image that answers "what happens in this video?" in seconds. It is far easier to share in a document or chat than a clip the recipient has to watch.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Who Actually Needs One?</h2>
        <ul className="space-y-3 mb-6">
          {[
            'Directors and planners who want to see the rhythm of a sequence before final editing.',
            'Editors reviewing a rough cut with a client who cannot comment on a video file.',
            'Educators building a visual outline from a lecture recording.',
            'Social media teams mapping every beat of a short clip into a single preview image.',
            'Anyone auditing a long recording who needs to find a section fast.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 1: Generate a Storyboard in the Browser</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          Vidtill extracts frames from your video and then assembles them into a film-style storyboard. Your file stays on your device throughout.
        </p>
        <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-700 mb-6">
          <ol className="space-y-4">
            {[
              'Load your video (MP4, MOV, AVI, or WebM).',
              'Extract frames at an interval that gives you one panel per beat — one every few seconds is a good start.',
              'Select the frames you want in the storyboard and open the storyboard tool.',
              'Set the number of columns, choose a background, and toggle the title header and timestamps.',
              'Preview, refresh, and download the finished contact sheet.'
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300">
                <span className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 text-sm font-bold flex-shrink-0">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-zinc-300 leading-relaxed mb-6">
          You need at least two frames. Timestamps are worth switching on — they turn a nice-looking grid into a practical index that tells you exactly where to jump in the timeline.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Method 2: FFmpeg Tile Filter</h2>
        <p className="text-zinc-300 leading-relaxed mb-4">
          If you prefer the command line, FFmpeg can build a contact sheet in one pass:
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-3 font-mono text-sm overflow-x-auto">
          <code className="text-amber-400 block whitespace-pre">{'ffmpeg -i input.mp4 -vf "fps=1/5,scale=320:-1,tile=4x4" -frames:v 1 storyboard.jpg'}</code>
        </div>
        <p className="text-zinc-500 text-xs mb-6">One frame every 5 seconds, scaled to 320 px, arranged in a 4×4 grid.</p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Design Tips for a Readable Storyboard</h2>
        <ul className="space-y-3 mb-6">
          {[
            'Keep columns between 3 and 5. More than that and the individual frames get too small to read.',
            'Use a light background for dark footage and a dark background for bright footage.',
            'Include timestamps if the sheet will be used for navigation or review.',
            'Sample evenly rather than randomly — a regular rhythm makes the sequence easier to understand.',
            'Add a title header when the sheet will be shared outside your team.'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-zinc-300">
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">Storyboard vs. Long Image</h2>
        <p className="text-zinc-300 leading-relaxed mb-6">
          A storyboard is a grid; a long image stitches frames into one vertical strip. Use a grid when you want an overview of the whole video. Use a long image when the sequence itself is the point — for example a step-by-step tutorial or a cinematic breakdown. Vidtill supports both from the same set of extracted frames.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">How many frames do I need for a storyboard?</h3>
            <p className="text-zinc-400 text-sm">At least two. For a short clip, 8–16 evenly spaced frames usually tell the story.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Can I add timestamps to each panel?</h3>
            <p className="text-zinc-400 text-sm">Yes. The storyboard tool can print each frame's timestamp beneath it.</p>
          </div>
          <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
            <h3 className="font-semibold text-white mb-2">Is a storyboard the same as a contact sheet?</h3>
            <p className="text-zinc-400 text-sm">Essentially yes — both are grids of sampled frames. "Storyboard" is the planning term; "contact sheet" comes from editing.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-6 border border-amber-500/20 mt-8">
          <h3 className="text-xl font-bold text-white mb-3">Make a Storyboard from Your Video</h3>
          <p className="text-zinc-300 mb-4">
            Extract frames at even intervals and arrange them into a clean, shareable contact sheet — right in your browser.
          </p>
          <a href="/app" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors">
            <Camera className="w-5 h-5" />
            <span>Open Vidtill →</span>
          </a>
        </div>
      </>
    )
  },
};

/** 作者署名：与 AdSense 收款人、W-8BEN 及关于页保持一致的真实身份 */
const AUTHOR_BY_LABEL: Record<string, string> = {
  'zh-CN': '作者',
  'zh-TW': '作者',
  en: 'By',
  ja: '著者',
  ko: '작성자',
  fr: 'Par',
  de: 'Von',
  es: 'Por',
  pt: 'Por',
  it: 'Di',
};
const AUTHOR_NAME: Record<string, string> = {
  'zh-CN': '曾宪波',
  'zh-TW': '曾憲波',
  en: 'Zeng Xianbo',
  ja: 'Zeng Xianbo（曾憲波）',
  ko: 'Zeng Xianbo',
  fr: 'Zeng Xianbo',
  de: 'Zeng Xianbo',
  es: 'Zeng Xianbo',
  pt: 'Zeng Xianbo',
  it: 'Zeng Xianbo',
};

export function BlogArticle({ slug, onNavigate }: BlogArticleProps) {
  const { currentLanguage, applyPageSEO } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  
  const article = articleContents[slug];

  const t = createBlogT(currentLanguage);

  // Get article translation data
  const getArticleTranslation = (articleSlug: string) => {
    const langData = (translations as any)[currentLanguage]?.blog?.articles || {};
    const enData = (translations as any)['en']?.blog?.articles || {};
    return langData[articleSlug] || enData[articleSlug] || null;
  };

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [slug]);

  // 页面级 SEO：文章独立 title/description/canonical/hreflang + BlogPosting 结构化数据
  useEffect(() => {
    const translation = getArticleTranslation(slug) as
      | { title?: string; excerpt?: string }
      | null;
    const title = translation?.title || article?.title || slug;
    // 摘要优先用翻译文案；缺失时兜底为本地化的博客描述，绝不回落到未翻译的键名
    const description =
      translation?.excerpt ||
      `${title} — ${t('description') || 'Vidtill blog article on video frame extraction.'}`;

    applyPageSEO({
      path: `/blog/${slug}`,
      title: `${title} | Vidtill`,
      description,
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: title,
          description,
          url: `https://vidtill.com/blog/${slug}`,
          datePublished: article?.date,
          dateModified: article?.updated || article?.date,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://vidtill.com/blog/${slug}`,
          },
          inLanguage: currentLanguage,
          author: {
            '@type': 'Person',
            name: 'Zeng Xianbo',
            url: 'https://vidtill.com/about',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Vidtill',
            logo: { '@type': 'ImageObject', url: 'https://vidtill.com/og-image.png' },
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vidtill.com' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://vidtill.com/blog' },
            {
              '@type': 'ListItem',
              position: 3,
              name: title,
              item: `https://vidtill.com/blog/${slug}`,
            },
          ],
        },
      ],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, currentLanguage, applyPageSEO]);

  const handleBackToBlog = () => {
    onNavigate('blog');
  };

  const handleBackToHome = () => {
    onNavigate('app');
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t('notFoundTitle')}</h1>
          <button
            onClick={handleBackToBlog}
            className="text-amber-400 hover:text-amber-300 transition-colors"
          >
            ← {t('backToBlog')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%)',
            top: '5%',
            right: '-10%',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-2xl border-b border-amber-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <a
              href="/blog"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                handleBackToBlog();
              }}
              className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">{t('backToBlog')}</span>
            </a>

            <div className="flex items-center gap-2">
              <div className="relative p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xl font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Share2 className="w-5 h-5" />}
              <span className="text-sm font-medium hidden sm:inline">{copied ? t('copied') : t('share')}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <header className="relative pt-24 sm:pt-32 pb-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            {/* Category Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 rounded-full border border-amber-500/20 mb-4">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold text-amber-400">{article.category}</span>
            </div>

            {/* Title - Use translated title if available */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              {getArticleTranslation(slug)?.title || article.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-500">{AUTHOR_BY_LABEL[currentLanguage] || 'By'}</span>
                <a
                  href="/about"
                  className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
                >
                  {AUTHOR_NAME[currentLanguage] || 'Zeng Xianbo'}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>
                  {article.date}
                  {article.updated && article.updated !== article.date
                    ? ` · ${t('updatedLabel')} ${article.updated}`
                    : ''}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2">
              {article.keywords.map((keyword) => (
                <span 
                  key={keyword}
                  className="px-3 py-1 bg-zinc-800/80 rounded-full text-xs text-zinc-400 border border-zinc-700"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Language Notice Banner - Show when not in English */}
      {currentLanguage !== 'en' && (
        <div className="relative pb-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
              <Globe className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-300 text-sm">{t('languageNotice')}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Article Content */}
      <article className="relative pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className={`prose prose-invert prose-zinc max-w-none transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            {article.content}
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="relative py-12 border-t border-zinc-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-white">
            {t('ctaTitle')}
          </h2>
          <p className="text-zinc-400 mb-6">
            {t('ctaDescription')}
          </p>
          <button
            onClick={handleBackToHome}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-400 hover:to-orange-400 transition-all duration-300 hover:scale-105 shadow-xl shadow-amber-500/30"
          >
            <Camera className="w-5 h-5" />
            <span>{t('startExtracting')}</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-lg font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a
                href="/about"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {t('footer.about') as string}
              </a>
              <a
                href="/privacy"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('privacy');
                }}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {t('footer.privacy') as string}
              </a>
              <button
                onClick={() => setFeedbackOpen(true)}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                {t('footer.feedback') as string}
              </button>
            </div>
          </div>

          <p className="mt-6 text-sm text-zinc-500 text-center border-t border-zinc-800/50 pt-6">
            © 2026 Vidtill. {t('footer.copyright') as string}
          </p>
        </div>
      </footer>

      <FeedbackDialog
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        page="article"
      />
    </div>
  );
}
