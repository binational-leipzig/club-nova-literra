import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getEventPreview } from './event-preview.js'

test('events without media use the supplied cover with its original dimensions', () => {
  for (const event of [{}, { videos: [], photos: [] }]) {
    const preview = getEventPreview(event)
    assert.equal(preview.fallback, true)
    const image = readFileSync(new URL(`../public${preview.src}`, import.meta.url))
    assert.equal(image.subarray(1, 4).toString(), 'PNG')
    assert.equal(image.readUInt32BE(16), preview.width)
    assert.equal(image.readUInt32BE(20), preview.height)
  }
})

test('a dedicated cover takes priority over video and gallery images', () => {
  const preview = getEventPreview({
    id: 'meeting',
    cover: { file: 'dedicated-cover', portrait: true },
    videos: [{ file: 'video-poster' }],
    photos: ['01'],
  })
  assert.equal(preview.src, '/media/aktuelles/dedicated-cover.jpg')
  assert.equal(preview.fallback, false)
  assert.ok(preview.height > preview.width)
})

test('adding a video replaces the fallback with its poster', () => {
  const event = { id: 'workshop', videos: [] }
  assert.equal(getEventPreview(event).fallback, true)
  event.videos.push({ file: 'workshop-poster' })
  assert.equal(getEventPreview(event).src, '/media/aktuelles/workshop-poster.jpg')
  assert.equal(getEventPreview(event).fallback, false)
})

test('gallery-only events use a real photo even when videos are omitted', () => {
  const preview = getEventPreview({ id: 'club meeting', photos: ['01'] })
  assert.equal(preview.src, '/media/events/club%20meeting/01.webp')
  assert.equal(preview.fallback, false)
})
