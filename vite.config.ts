import tailwindcss from '@tailwindcss/vite'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import adapter from '@sveltejs/adapter-node'

const prod = process.env.NODE_ENV == 'production'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      csp: {
        mode: prod ? 'hash' : 'auto',
        directives: {
          'base-uri': ['delfick.com'],
          'object-src': ['none'],
          'frame-src': [
            'self',
            'https://twitter.com',
            'platform.twitter.com',
            'syndication.twitter.com'
          ],

          'img-src': [
            'self',
            'data:',
            'abs.twimg.com',
            'https://pbs.twimg.com',
            'ton.twimg.com',
            'platform.twitter.com',
            'https://syndication.twitter.com'
          ],
          'script-src': [
            'self',
            'http:',
            'https:',
            'https://cdn.syndication.twimg.com',
            'api.twitter.com',
            'platform.twitter.com',
            'sha256-rwMOiOeVICH7/Cjy5SkreID3OOi5HTrit357k22hUDQ=',
            'sha256-94WxU203ItVdYeuHa4UBPQzWANAxvaHV/BgTnRrE/14='
          ],
          'style-src': [
            'self',
            'unsafe-inline',
            'https://ton.twimg.com',
            'platform.twitter.com',
            'https://cdnjs.cloudflare.com'
          ]
        }
      }
    })
  ]
})
