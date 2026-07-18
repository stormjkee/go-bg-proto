import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/go-bg-proto/', // деплой в подкаталог GitHub Pages
  server: { port: 5181 },
})
