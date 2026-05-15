import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  root: 'frontend',
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/health': 'http://localhost:4000',
      '/metrics': 'http://localhost:4000'
    }
  },
  build: {
    outDir: '../dist/frontend',
    emptyOutDir: true
  }
});
