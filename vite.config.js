import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativa: funciona en GitHub Pages sin importar el nombre del repo
export default defineConfig({
  base: './',
  plugins: [react()],
})
