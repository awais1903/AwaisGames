import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // needed for Android WebView (file:///android_asset/) and Netlify
  build: { outDir: '../app/src/main/assets/game', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
