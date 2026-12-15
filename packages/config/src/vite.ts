import { resolve } from 'node:path';
import stylex from '@stylexjs/unplugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type PluginOption, type UserConfig } from 'vite';

export interface AppViteConfig {
  apiTarget?: string;
  define?: UserConfig['define'];
  plugins?: PluginOption[];
  port?: number;
}

export interface StylexPluginOptions {
  dev?: boolean;
  runtimeInjection?: boolean;
}

const MONOREPO_ROOT = resolve(import.meta.dirname, '../../..');

const VENDOR_CHUNK_GROUPS = [
  { name: 'vendor-react', test: /[\\/]node_modules[\\/]react(?:-dom)?[\\/]/ },
  {
    name: 'vendor-tanstack',
    test: /[\\/]node_modules[\\/]@tanstack[\\/]/,
  },
  {
    name: 'vendor-stylex',
    test: /[\\/]node_modules[\\/]@stylexjs[\\/]stylex[\\/]/,
  },
];

export function createStylexPlugin({
  dev = false,
  runtimeInjection = false,
}: StylexPluginOptions = {}): PluginOption {
  return stylex({
    dev,
    runtimeInjection,
    useCSSLayers: false,
    unstable_moduleResolution: {
      type: 'commonJS',
      rootDir: MONOREPO_ROOT,
      themeFileExtension: '.stylex',
    },
  });
}

export function createAppViteConfig({
  apiTarget,
  define,
  plugins = [],
  port = 5173,
}: AppViteConfig = {}) {
  return defineConfig(({ mode }) => ({
    ...(define ? { define } : {}),
    plugins: [
      createStylexPlugin({ dev: mode === 'development', runtimeInjection: false }),
      ...plugins,
      react(),
    ],
    build: {
      modulePreload: { polyfill: false },
      rolldownOptions: {
        output: {
          codeSplitting: { groups: VENDOR_CHUNK_GROUPS },
        },
      },
    },
    server: {
      host: true,
      port,
      strictPort: true,
      ...(apiTarget
        ? {
            proxy: {
              '/api': {
                target: apiTarget,
                changeOrigin: true,
              },
            },
          }
        : {}),
    },
  }));
}
