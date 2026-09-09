import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      include: '**/*.{jsx,js}',
    }),
  ],
  resolve: {
    alias: [
      { find: /^firebase$/, replacement: path.resolve(__dirname, './src/firebase.js') },
      { find: '@', replacement: path.resolve(__dirname, './src') },
      { find: 'api', replacement: path.resolve(__dirname, './src/api') },
      { find: 'Auth', replacement: path.resolve(__dirname, './src/Auth') },
      { find: 'components', replacement: path.resolve(__dirname, './src/components') },
      { find: 'constants', replacement: path.resolve(__dirname, './src/constants') },
      { find: 'assets', replacement: path.resolve(__dirname, './src/assets') },
      { find: 'material-table', replacement: path.resolve(__dirname, './src/components/utils/DataTable/DataTable.jsx') },
    ],
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-mui': ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
          'vendor-firebase': ['firebase/compat/app', 'firebase/compat/auth', 'firebase/compat/firestore', 'firebase/compat/storage', 'firebase/compat/functions'],
        },
      },
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
});
