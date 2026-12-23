/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint2';
import path from 'path';
import deadFile from 'vite-plugin-deadfile';

const mobile = !!/android|ios/.exec(process.env.TAURI_ENV_PLATFORM || '');

// https://vitejs.dev/config/
/** @type {import('vite').UserConfig} */
export default defineConfig((env) => ({
  plugins: [
    react(),
    legacy(),
    env.mode !== 'test' && eslint({ build: true }),
    deadFile({
      root: 'src',
      exclude: [
        '**/*.test.*',
        '**/*.http',
        'assets/**',
        '**/*.d.ts',
        'theme/**',
      ],
    }),
  ],

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 1. prevent vite from obscuring rust errors
  clearScreen: false,
  // 2. tauri expects a fixed port, fail if that port is not available
  server: {
    port: 1420,
    strictPort: true,
    host: mobile ? '0.0.0.0' : false,
    hmr: mobile
      ? {
          protocol: 'ws',
          host: '192.168.1.85',
          port: 1421,
        }
      : undefined,
    watch: {
      // 3. tell vite to ignore watching `src-tauri`
      ignored: ['**/src-tauri/**'],
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    reporters: ['default', ['html', { outputDir: './tests', singleFile: true }]],
    css: true,
    coverage: {
      enabled: true,
      provider: 'istanbul', // or 'v8'
      reportsDirectory: './tests/coverage',
    },
  },
  resolve: {
    alias: {
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@pages': path.resolve(import.meta.dirname, './src/pages'),
      '@hooks': path.resolve(import.meta.dirname, './src/hooks'),
      '@services': path.resolve(import.meta.dirname, './src/services'),
      '@store': path.resolve(import.meta.dirname, './src/store'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@models': path.resolve(import.meta.dirname, './src/types'),
      '@assets': path.resolve(import.meta.dirname, './src/assets'),
    },
  },
}));
