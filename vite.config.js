import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    {
      name: 'shared-page-layout',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(/<!-- layout:(header|footer|event-dialog) -->/g, (_, name) =>
            readFileSync(new URL(`./src/partials/${name}.html`, import.meta.url), 'utf8'),
          )
        },
      },
    },
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        events: fileURLToPath(new URL('./events/index.html', import.meta.url)),
      },
    },
  },
  server: {
    port: 5173,
  },
})
