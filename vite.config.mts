import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1', port: 8082, strictPort: true },
  preview: { host: '127.0.0.1', port: 8082, strictPort: true },
  build: { outDir: 'build' },
  test: { globals: true }
})
