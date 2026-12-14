import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const root = fileURLToPath(new URL('.', import.meta.url))

// base './' permite publicar em subpasta (ex.: abcdofuturodigital.com.br/kit-alfabetizacao/)
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        matematica: resolve(root, 'matematica.html')
      }
    }
  }
})
