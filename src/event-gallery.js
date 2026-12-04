const copy = {
  de: {
    title: 'Fotos vom Treffen',
    photo: 'Foto',
    previous: 'Zurück',
    next: 'Weiter',
    position: (index, total) => `Foto ${index + 1} von ${total}`,
  },
  uk: {
    title: 'Фото з події',
    photo: 'Фото',
    previous: 'Назад',
    next: 'Далі',
    position: (index, total) => `Фото ${index + 1} з ${total}`,
  },
}

export function createEventGallery(root) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let item = null
  let language = 'de'
  let selected = 0
  let pointerStart = null
  const text = () => copy[language]
  const photoUrl = (file, thumbnail = false) =>
    `/media/events/${encodeURIComponent(item.id)}/${encodeURIComponent(file)}${thumbnail ? '-thumb' : ''}.webp`

  function showPhoto(index, focusThumbnail = false) {
    selected = (index + item.photos.length) % item.photos.length
    const image = root.querySelector('[data-gallery-image]')
    image.src = photoUrl(item.photos[selected])
    image.alt = `${text().position(selected, item.photos.length)}: ${item[language].cardTitle}`
    root.querySelector('[data-gallery-count]').textContent = text().position(
      selected,
      item.photos.length,
    )
    const buttons = [...root.querySelectorAll('[data-gallery-index]')]
    buttons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === selected))
    })
    const thumbnail = buttons[selected]
    const rail = root.querySelector('[data-gallery-thumbnails]')
    rail.scrollTo({
      left: thumbnail.parentElement.offsetLeft - (rail.clientWidth - thumbnail.offsetWidth) / 2,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    })
    if (focusThumbnail) thumbnail.focus({ preventScroll: true })
  }

  function render(nextItem, nextLanguage) {
    const index = item?.id === nextItem.id ? selected : 0
    item = nextItem.photos?.length ? nextItem : null
    language = nextLanguage === 'uk' ? 'uk' : 'de'
    pointerStart = null
    root.hidden = !item
    if (!item) {
      root.replaceChildren()
      return
    }
    root.innerHTML = /* HTML */ `
      <h4 id="event-gallery-title" class="font-display">${text().title}</h4>
      <div class="event-gallery-stage">
        <img
          data-gallery-image
          width="1600"
          height="1200"
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </div>
      <div class="event-gallery-controls">
        <button
          type="button"
          class="event-control"
          data-gallery-step="-1"
          ${item.photos.length < 2 ? 'disabled' : ''}
        >
          ${text().previous}
        </button>
        <p data-gallery-count aria-live="polite" aria-atomic="true"></p>
        <button
          type="button"
          class="event-control"
          data-gallery-step="1"
          ${item.photos.length < 2 ? 'disabled' : ''}
        >
          ${text().next}
        </button>
      </div>
      <ul class="event-gallery-thumbnails" data-gallery-thumbnails>
        ${item.photos
          .map(
            (file, index) => /* HTML */ `
              <li>
                <button
                  type="button"
                  data-gallery-index="${index}"
                  aria-label="${text().photo} ${index + 1}"
                  aria-pressed="false"
                >
                  <img
                    src="${photoUrl(file, true)}"
                    width="280"
                    height="200"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </li>
            `,
          )
          .join('')}
      </ul>
    `
    showPhoto(index)
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-gallery-index], [data-gallery-step]')
    if (!button || !item) return
    showPhoto(
      button.hasAttribute('data-gallery-index')
        ? Number(button.dataset.galleryIndex)
        : selected + Number(button.dataset.galleryStep),
    )
  })

  root.addEventListener('keydown', (event) => {
    if (!item || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const index =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? item.photos.length - 1
          : selected + (event.key === 'ArrowRight' ? 1 : -1)
    showPhoto(index, !!event.target.closest('[data-gallery-index]'))
  })

  root.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' && event.target.matches('[data-gallery-image]')) {
      pointerStart = { x: event.clientX, y: event.clientY }
    }
  })
  root.addEventListener('pointerup', (event) => {
    if (!pointerStart || !item) return
    const dx = event.clientX - pointerStart.x
    const dy = event.clientY - pointerStart.y
    pointerStart = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      showPhoto(selected + (dx < 0 ? 1 : -1))
    }
  })
  root.addEventListener('pointercancel', () => {
    pointerStart = null
  })

  return {
    render,
    clear() {
      item = null
      pointerStart = null
      root.replaceChildren()
      root.hidden = true
    },
  }
}
