import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // The combined Docker deployment serves this app under /admin. A standalone
  // Vercel project serves it at the domain root instead.
  base: process.env.VERCEL === '1' ? '/' : '/admin/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
})
