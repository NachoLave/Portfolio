import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que funcione también servido desde un subdirectorio (ej: GitHub Pages)
export default defineConfig({
  plugins: [react()],
  base: './',
})
