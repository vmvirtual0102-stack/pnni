import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/ced': {
        target: 'https://www.n8n.meuminizin.shop',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/ced/, '/webhook/ced'),
      },
    },
  },
})
