import { defineConfig } from 'vite';
import { cpSync, mkdirSync } from 'node:fs';
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true, sourcemap: false },
  plugins: [{ name: 'local-fonts', closeBundle() { mkdirSync('dist/fonts', {recursive:true}); cpSync('node_modules/@excalidraw/excalidraw/dist/prod/fonts', 'dist/fonts', {recursive:true}); } }]
});
