const posterDirectory = '/media/aktuelles'

export const eventPosterUrl = (file) => `${posterDirectory}/${encodeURIComponent(file)}.jpg`
export const eventVideoUrl = (file) => `${posterDirectory}/${encodeURIComponent(file)}.mp4`
export const eventPhotoUrl = (eventId, file, thumbnail = false) =>
  `/media/events/${encodeURIComponent(eventId)}/${encodeURIComponent(file)}${thumbnail ? '-thumb' : ''}.webp`
