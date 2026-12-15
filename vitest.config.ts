import stylex from '@stylexjs/unplugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    stylex({
      dev: true,
      runtimeInjection: true,
      useCSSLayers: false,
      unstable_moduleResolution: {
        type: 'commonJS',
        rootDir: import.meta.dirname,
        themeFileExtension: '.stylex',
      },
    }),
    react(),
  ],
  test: {
    clearMocks: true,
    environment: 'happy-dom',
    globals: true,
    include: ['{apps,packages}/*/tests/**/*.test.{ts,tsx}'],
    pool: 'threads',
    restoreMocks: true,
    setupFiles: ['./packages/config/src/vitest.setup.ts'],
  },
});
