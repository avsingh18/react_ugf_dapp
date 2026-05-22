import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    base: '/react_ugf_dapp/', // Add this line (include the slashes)
  plugins: [react()],
})
