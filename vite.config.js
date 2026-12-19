import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' para que funcione en GitHub Pages (usuario.github.io/nombre-del-repo/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
