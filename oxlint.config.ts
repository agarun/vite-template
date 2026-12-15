import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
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
  ignorePatterns: [...(core.ignorePatterns ?? []), '**/dist/**', '**/routeTree.gen.ts'],
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: 'deny',
    typeAware: true,
  },
  plugins: ['typescript', 'unicorn', 'oxc'],
  rules: {},
});
