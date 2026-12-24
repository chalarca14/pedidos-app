import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {                                   // en desarrollo
      '/api': {                                // lo que empiece por /api
        target: 'http://localhost:3000',       // va a nuestra API
        rewrite: (ruta) => ruta.replace(/^\/api/, ''), // sin el prefijo
      },
    },
  },
})