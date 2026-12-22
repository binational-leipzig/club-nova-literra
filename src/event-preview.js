import { eventPhotoUrl, eventPosterUrl } from './event-media.js'

const fallbackPreview = Object.freeze({
  src: '/media/event-placeholder.png',
  width: 1600,
  height: 1200,
  fallback: true,
})

export function getEventPreview(event) {
  if (event.cover?.src) return { ...event.cover, fallback: false }

  const poster = event.cover?.file ? event.cover : event.videos?.find((video) => video.file)
  if (poster) {
    return {
      src: eventPosterUrl(poster.file),
      width: poster.portrait ? 714 : 1280,
      height: poster.portrait ? 1280 : 714,
      fallback: false,
    }
  }

  const photo = event.photos?.[0]
  if (photo) {
    return {
      src: eventPhotoUrl(event.id, photo),
      fallback: false,
    }
  }

  return fallbackPreview
}
