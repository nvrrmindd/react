import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this app from https://nvrrmindd.github.io/react/final/dist/
  base: '/react/final/dist/',
  build: {
    // dist/asset-manifest.json lists every built file (including lazy page chunks).
    // The service worker reads it on install and pre-caches all of them.
    manifest: 'asset-manifest.json',
    chunkSizeWarningLimit: 1000, // firebase SDK is big
  },
})
