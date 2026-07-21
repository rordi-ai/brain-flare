import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// Astryx ships pre-built CSS, so no StyleX build plugin is needed here.
// The @stylexjs/stylex peer dep is satisfied at runtime by the installed package.
export default defineConfig({
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
  ],
  server: {
    // Bind to all interfaces so the dev server is reachable over Tailscale.
    host: true,
    port: 5199,
    // Allow the Tailscale MagicDNS hostname through Vite's host check.
    allowedHosts: ['acfs-dev.tail063234.ts.net', '.ts.net'],
  },
})
