
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },

  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        security: resolve(process.cwd(), 'security-check.html'),
        learn: resolve(process.cwd(), 'learn.html'),
        recovery: resolve(process.cwd(), 'recovery.html')
      }
    }
  }
});
