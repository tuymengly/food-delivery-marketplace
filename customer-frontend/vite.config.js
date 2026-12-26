import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
   server: {
    port: 5174,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/admin': {
        target: 'http://127.0.0.1:5173',
        changeOrigin: true,
        ws: true,
      },
      '/restaurant': {
        target: 'http://127.0.0.1:5173',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => `/admin${path}`,
      },
      '/driver': {
        target: 'http://127.0.0.1:5173',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => `/admin${path}`,
      },
    },
  },
})
