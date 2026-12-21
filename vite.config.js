import { defineConfig } from 'vite';

/* Plain multi-module site: index.html → js/main.js. Static files served unchanged live in public/
   (public/audio/vo/<key>.mp3 → /audio/vo/<key>.mp3). base './' keeps the built dist/ working from any folder. */
export default defineConfig({
  base: './',
  server: { port: 5180, strictPort: true, host: '127.0.0.1' },
  preview: { port: 4173, strictPort: true, host: '127.0.0.1' },
  build: { outDir: 'dist', chunkSizeWarningLimit: 2000 },
});
