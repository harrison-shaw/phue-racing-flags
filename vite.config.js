import { defineConfig } from 'vite'

export default defineConfig({
  // Treat web/ as the project root so index.html and sources are found there
  root: 'web',
  // Relative base so built assets work when served from Eel's local HTTP server
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
