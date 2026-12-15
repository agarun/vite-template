import { createAppViteConfig } from '@starter/config';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

export default createAppViteConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
  ],
  port: 5173,
});
