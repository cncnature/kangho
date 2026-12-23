import { defineConfig } from 'vite';
export default defineConfig({ base: './', server: { port: 5180, strictPort: true, host: '127.0.0.1', fs: { strict: false }, hmr: false, watch: { ignored: ['**/tools/ext/**', '**/shots/**'] } },
  build: { outDir: 'docs', target: 'es2022', chunkSizeWarningLimit: 4000, rolldownOptions: { output: { codeSplitting: false } } } });
