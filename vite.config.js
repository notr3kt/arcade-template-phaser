import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  root: 'public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'bundle.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  server: {
    fs: {
      allow: [path.resolve(__dirname)],
    },
  },
});
