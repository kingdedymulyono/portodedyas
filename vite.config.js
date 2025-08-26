import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // server: {
  //   host: '10.16.1.54', // atau '0.0.0.0'
  // },
  base:"/portofolio",
  build: {  
    "outDir": "docs"
  }
})
