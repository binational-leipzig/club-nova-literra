import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { events, announcements } from './events-data.js'
import { eventPhotoUrl, eventPosterUrl, eventVideoUrl } from './event-media.js'
import { getEventPreview } from './event-preview.js'

const published = [...events, ...announcements]
const assertAsset = (path, eventId) =>
  assert.ok(
    existsSync(new URL(`../public${path}`, import.meta.url)),
    `${eventId}: missing public asset ${path}`,
  )

test('every published event and announcement has an available preview', () => {
  for (const event of published) {
    const preview = getEventPreview(event)
    assertAsset(preview.src, event.id)
    if (preview.mobile) assertAsset(preview.mobile.src, event.id)
  }
})

test('published videos include both the video and its poster', () => {
  for (const event of published) {
    for (const video of event.videos || []) {
      assertAsset(eventPosterUrl(video.file), event.id)
      assertAsset(eventVideoUrl(video.file), event.id)
    }
  }
})

test('each published gallery photo includes its thumbnail', () => {
  for (const event of published) {
    for (const photo of event.photos || []) {
      assertAsset(eventPhotoUrl(event.id, photo), event.id)
      assertAsset(eventPhotoUrl(event.id, photo, true), event.id)
    }
  }
})
