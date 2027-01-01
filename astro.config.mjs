import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'load'
  },
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['three', 'gsap']
    }
  }
});
