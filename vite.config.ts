import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D engine (three.js) is a single lazily-loaded chunk of ~1 MB (≈290 kB gzipped).
    chunkSizeWarningLimit: 1200,
  },
})
