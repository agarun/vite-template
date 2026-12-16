import { defineConfig } from 'oxlint';
import react from 'ultracite/oxlint/react';
import tanstack from 'ultracite/oxlint/tanstack';

export default defineConfig({
  $schema: './node_modules/oxlint/configuration_schema.json',
  categories: {
    correctness: 'error',
  },
  env: {
    builtin: true,
  },
  extends: [react, tanstack],
  ignorePatterns: ['**/dist/**', '**/routeTree.gen.ts', 'node_modules/**'],
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: 'deny',
    typeAware: true,
  },
  plugins: ['typescript', 'unicorn', 'oxc'],
  rules: {
    eqeqeq: 'error',
    'no-var': 'error',
    'typescript/no-explicit-any': 'error',
    'typescript/no-non-null-assertion': 'error',
  },
});
