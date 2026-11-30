import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function sitemapPlugin(): Plugin {
  return {
    name: 'sitemap',
    apply: 'build',
    closeBundle() {
      const site = process.env.VITE_SITE_URL?.replace(/\/$/, '')
      if (!site) return
      const source = readFileSync('src/data/products.ts', 'utf8')
      const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1])
      const paths = [
        '/',
        '/about',
        '/products',
        '/certificates',
        '/documents',
        '/contact',
        '/inquire',
        '/privacy',
        ...slugs.map((slug) => `/products/${slug}`),
      ]
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
        .map((path) => `  <url><loc>${site}${path}</loc></url>`)
        .join('\n')}\n</urlset>\n`
      writeFileSync('dist/sitemap.xml', xml)
      writeFileSync(
        'dist/robots.txt',
        `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${site}/sitemap.xml\n`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
})
