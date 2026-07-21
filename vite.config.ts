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
    // Allow this tailnet's MagicDNS hosts (any *.ts.net). IP-literal access is
    // always permitted by Vite, so viewing via the Tailscale IP works too.
    allowedHosts: ['.ts.net'],
  },
  preview: {
    // Used by the managed container deploy (`vite preview`). The public
    // Cloudflare hostname isn't known ahead of time, so allow any host here.
    host: true,
    port: 8080,
    allowedHosts: true,
  },
})
