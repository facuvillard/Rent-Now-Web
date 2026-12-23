import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const dir = (name: string) => fileURLToPath(new URL(`./src/${name}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(['api', 'auth', 'components', 'constants', 'assets', 'utils', 'test'].map((n) => [n, dir(n)])),
  },
  server: { port: 3000, host: '0.0.0.0' },
  preview: { port: 3000, host: '0.0.0.0' },
  build: { chunkSizeWarningLimit: 1500 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    env: { VITE_API_URL: 'http://api.test/api', VITE_GOOGLE_CLIENT_ID: '' },
    testTimeout: 20000,
  },
});
