import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Local backend. Override with VITE_BACKEND_URL if your API runs elsewhere.
  const backendTarget = env.VITE_BACKEND_URL || 'http://localhost:3001'

  const proxy = {
    '/api': {
      target: backendTarget,
      changeOrigin: true,
      rewrite: (requestPath: string) => requestPath.replace(/^\/api/, ''),
    },
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // /api/* is proxied in both `vite dev` and `vite preview`, so the
    // frontend can talk to the local backend without any .env file.
    server: { proxy },
    preview: { proxy },
  }
})
