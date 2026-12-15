import { defineConfig } from 'oxfmt';

export default defineConfig({
  $schema: './node_modules/oxfmt/configuration_schema.json',
  singleQuote: true,
  trailingComma: 'es5',
  sortImports: {
    newlinesBetween: false,
  },
  sortPackageJson: true,
  ignorePatterns: ['**/dist/**', '**/routeTree.gen.ts', 'pnpm-lock.yaml'],
});
