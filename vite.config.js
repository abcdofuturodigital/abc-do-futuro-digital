import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' permite publicar em subpasta (ex.: abcdofuturodigital.com.br/kit-alfabetizacao/)
export default defineConfig({
  plugins: [vue()],
  base: './'
})
