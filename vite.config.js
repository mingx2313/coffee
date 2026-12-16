import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // STATIC_BASE builds for mingchew.com/works/aether-brew/
  base: process.env.STATIC_BASE || '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
