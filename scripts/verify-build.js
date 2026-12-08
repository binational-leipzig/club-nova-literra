import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const outputRoot = join(projectRoot, 'dist')
const publicRoot = join(projectRoot, 'public')
const pages = ['index.html', 'events/index.html']

for (const page of pages) {
  const html = await readFile(join(outputRoot, page), 'utf8')
  assert.ok(!html.includes('<!-- layout:'), `${page}: shared layout was not expanded`)
  const pageUrl = new URL(page, 'https://build.local/')
  for (const [, value] of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
    const url = new URL(value.replaceAll('&amp;', '&'), pageUrl)
    if (url.origin !== pageUrl.origin) continue
    let target = join(outputRoot, `.${decodeURIComponent(url.pathname)}`)
    if ((await stat(target)).isDirectory()) target = join(target, 'index.html')
    assert.ok((await stat(target)).isFile(), `${page}: missing resource ${url.pathname}`)
  }
}

async function verifyPublicAssets(directory) {
  let count = 0
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = join(directory, entry.name)
    if (entry.isDirectory()) {
      count += await verifyPublicAssets(source)
    } else if (entry.isFile()) {
      const path = relative(publicRoot, source)
      const [original, built] = await Promise.all([
        readFile(source),
        readFile(join(outputRoot, path)),
      ])
      assert.ok(original.equals(built), `Public asset changed during build: ${path}`)
      count += 1
    }
  }
  return count
}

const count = await verifyPublicAssets(publicRoot)
console.log(`Verified ${pages.length} HTML pages and ${count} public assets for static hosting.`)
