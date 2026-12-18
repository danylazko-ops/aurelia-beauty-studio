import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths: the build works at a domain root or in any sub-folder
  base: './',
  plugins: [react(), tailwindcss()],
})
