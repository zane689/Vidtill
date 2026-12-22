import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// 跨域隔离头只加在 /app 工具页（FFmpeg.wasm 需要 SharedArrayBuffer）。
// 其他页面保持无 COEP，否则 Google AdSense 的跨域广告 iframe 会被拦截。
// 生产由 public/_headers 控制；这里只负责 dev / preview 行为一致。
const isolatedAppHeaders = (): Plugin => {
  const middleware = (req: { url?: string }, res: { setHeader: (k: string, v: string) => void }, next: () => void) => {
    const pathname = new URL(req.url || '/', 'http://localhost').pathname
    if (pathname === '/app' || pathname === '/app/') {
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
      res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp')
    }
    next()
  }
  return {
    name: 'isolated-app-headers',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), isolatedAppHeaders()],
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'],
  },
  worker: {
    format: 'es',
    plugins: () => [],
  },
  build: {
    target: 'esnext',
    minify: 'terser',
    cssMinify: true,
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug'],
        passes: 2,
      },
      mangle: {
        safari10: true,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // FFmpeg chunk - heavy library loaded on demand
          if (id.includes('@ffmpeg')) {
            return 'ffmpeg'
          }
          // React ecosystem chunk
          if (id.includes('react') || id.includes('react-dom')) {
            return 'react-vendor'
          }
          // UI icons chunk
          if (id.includes('lucide-react')) {
            return 'icons'
          }
          // Utilities chunk
          if (id.includes('jszip')) {
            return 'utils'
          }
        },
        // Optimize chunk file naming
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name || ''
          if (info.endsWith('.css')) {
            return 'assets/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
      },
    },
    // Enable source maps for production debugging (optional)
    sourcemap: false,
    // Reduce chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
})
