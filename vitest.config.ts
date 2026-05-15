import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['frontend/tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      thresholds: {
        branches: 75,
        functions: 85,
        lines: 85,
        statements: 85
      },
      include: ['backend/src/services/**/*.ts', 'backend/src/models/campaign-state.ts'],
      exclude: ['backend/src/server.ts']
    }
  }
});
