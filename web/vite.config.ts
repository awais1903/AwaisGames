import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true,
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true,
  },
  base: './', // needed for Android WebView (file:///android_asset/) and Netlify
  build: { outDir: '../app/src/main/assets/game', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
