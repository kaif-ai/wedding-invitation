import { defineConfig } from 'vite'

export default defineConfig({
  // ... your existing plugins and settings
  server: {
    allowedHosts: [
      'sb-vwa2fx0597bp.vercel.run'
    ]
  }
})
