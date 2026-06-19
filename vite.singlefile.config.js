import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Genera dist/index.html con TODO inline (JS + CSS): un único archivo
// que se puede abrir con doble click, sin servidor ni npm.
//   npm run build:single
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
})
