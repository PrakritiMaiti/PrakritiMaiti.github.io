import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is './' so the build also works when served from a subpath
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    open: true
  }
})
