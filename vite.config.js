import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/subway-api': {
        target: 'http://swopenapi.seoul.go.kr',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/subway-api/, '/api/subway'),
      },
    },
  },
})
