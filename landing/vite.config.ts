import { defineConfig } from 'vite';
import { autoImportCreateElement } from './vite-plugin-auto-import';

export default defineConfig({
  server: {
    port: 3001,
    open: true
  },
  esbuild: {
    jsx: 'transform',
    jsxFactory: 'createElement',
    jsxFragment: 'Fragment'
  },
  plugins: [
    autoImportCreateElement()
  ],
  // Support History API routing - serve index.html for all routes
  appType: 'spa'
});
