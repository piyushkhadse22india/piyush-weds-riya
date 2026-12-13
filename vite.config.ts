import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// GitHub Pages serves the site at /piyush-weds-riya/
export default defineConfig({
  base: '/piyush-weds-riya/',
  plugins: [react(), tailwindcss()],
})
