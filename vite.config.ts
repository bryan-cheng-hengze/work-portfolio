import path from "path"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need an absolute image address. Vercel, Netlify and Cloudflare
// Pages each provide the site's address during a build. SITE_URL overrides them.
function siteAddress(): Plugin {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: vercel, NETLIFY, URL: netlify, CF_PAGES_URL } = process.env
  const address = SITE_URL || (vercel && 'https://' + vercel) || (NETLIFY && netlify) || CF_PAGES_URL || ''
  return {
    name: 'site-address',
    transformIndexHtml: html => html.replaceAll('__SITE_URL__', address.replace(/\/+$/, '')),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteAddress()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
