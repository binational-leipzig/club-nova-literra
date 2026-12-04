import { events, announcements } from './events-data.js'
import { createEventGallery } from './event-gallery.js'
import {
  addDays,
  calendarRows,
  dateKey,
  expandEvents,
  overview,
  parseDate,
  periodOccurrences,
  todayKey,
} from './event-model.js'

const copy = {
  de: {
    activity: 'Veranstaltungen',
    planning: 'Gemeinsam planen',
    details: 'Mehr erfahren',
    signup: 'Anmelden',
    tentative: 'Voraussichtlich',
    announcement: 'Ankündigung',
    noUpcoming: 'Die nächsten Termine stimmen wir gerade ab.',
    noPast: 'Hier gibt es noch keine vergangenen Veranstaltungen.',
    welcome:
      'Besprich Ideen und gestalte die nächsten Veranstaltungen mit — auch wenn du zum ersten Mal dabei bist.',
    join: 'Mitgestalten',
    nextEvents: 'Nächste Treffen',
    pastEvents: 'Letzte Treffen',
    jump: 'Zum nächsten Termin',
    jumpPast: 'Zum letzten Termin',
    previous: 'Zurück',
    next: 'Weiter',
    today: 'Heute',
    monthEvents: 'Termine in diesem Monat',
    monthEmpty:
      'In diesem Monat gibt es noch keine Termine. Die nächsten Treffen findest du in der Vorschau.',
    monthPastEmpty: 'In diesem Monat gibt es keine vergangenen Veranstaltungen.',
    dayEmpty: 'An diesem Tag gibt es keine Veranstaltung.',
    contactHint: 'Zur Anmeldung schreib uns über den Kontaktbereich.',
    timezone: 'Uhrzeiten gelten für Leipzig.',
    show: 'Anzeigen',
    countLabel: 'Termine',
    shown: (count, total) => `${count} von ${total} angezeigt`,
    nearestEvent: 'Nächste Veranstaltung',
    allEvents: 'Alle Veranstaltungen',
  },
  uk: {
    activity: 'Події та заняття',
    planning: 'Плануємо разом',
    details: 'Детальніше',
    signup: 'Записатися',
    tentative: 'Орієнтовно',
    announcement: 'Оголошення',
    noUpcoming: 'Дати наступних зустрічей ще узгоджуємо.',
    noPast: 'Тут поки немає минулих подій.',
    welcome:
      'Обговорюємо ідеї та готуємо наступні події. Долучайся, навіть якщо ти вперше в клубі.',
    join: 'Долучитися до проєкту',
    nextEvents: 'Найближчі зустрічі',
    pastEvents: 'Останні зустрічі',
    jump: 'До найближчої дати',
    jumpPast: 'До останньої дати',
    previous: 'Назад',
    next: 'Далі',
    today: 'Сьогодні',
    monthEvents: 'Події цього місяця',
    monthEmpty:
      'Цього місяця подій поки немає. Найближчі зустрічі дивись у списку — вони можуть бути в іншому місяці.',
    monthPastEmpty: 'Цього місяця минулих подій немає.',
    dayEmpty: 'Цього дня подій немає.',
    contactHint: 'Для запису напиши нам у розділі «Контакти».',
    timezone: 'Час вказано за Лейпцигом.',
    show: 'Показати',
    countLabel: 'Кількість подій',
    shown: (count, total) => `Показано ${count} з ${total}`,
    nearestEvent: 'Найближча подія',
    allEvents: 'Усі події',
  },
}
const mediaPath = '/media/aktuelles'
const occurrences = expandEvents(events)
const records = new Map(occurrences.map((record) => [record.key, record]))
announcements.forEach((item) =>
  records.set(item.id, { key: item.id, event: item, announcement: true }),
)
const hub = document.getElementById('events-hub')
const heroEvent = document.getElementById('hero-event')
const panel = document.getElementById('events-panel')
const pagination = document.getElementById('events-pagination')
const singleColumn = window.matchMedia('(max-width: 959px)')
const notices = document.getElementById('announcement-list')
const dialog = document.getElementById('event-dialog')
const media = document.getElementById('event-media')
const gallery = createEventGallery(document.getElementById('event-gallery'))
const contact = document.getElementById('event-contact')
const now = parseDate(todayKey())
const state = {
  language: 'de',
  view: 'upcoming',
  period: 'upcoming',
  type: 'all',
  extra: 0,
  month: new Date(now.getFullYear(), now.getMonth(), 1, 12),
  day: null,
  record: null,
}
const escape = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  )
const text = () => copy[state.language]
const format = (key, options = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  parseDate(key).toLocaleDateString(state.language === 'uk' ? 'uk-UA' : 'de-DE', options)
const eventDate = (record) =>
  `${record.event.tentative ? `${text().tentative}: ` : ''}${format(record.date)}`
const filtered = () => periodOccurrences(occurrences, state.period, todayKey(), state.type)
const previewDates = () => {
  const dates = filtered()
  return state.period === 'past' ? dates.reverse() : dates
}
const previewHeading = () => (state.period === 'past' ? text().pastEvents : text().nextEvents)
const previewJump = () => (state.period === 'past' ? text().jumpPast : text().jump)
const kind = (event) => /* HTML */ `
  <span class="event-kind" data-type="${event.type}">${text()[event.type]}</span>
`

function renderHeroEvent() {
  const record = occurrences.find((record) => record.date >= todayKey())
  const allEvents = /* HTML */ `
    <a class="event-primary" href="#events-title" data-show-events>${text().allEvents}</a>
  `
  const label = /* HTML */ `
    <p id="hero-event-label" class="eyebrow">${text().nearestEvent}</p>
  `
  heroEvent.hidden = false
  if (!record) {
    heroEvent.innerHTML = /* HTML */ `
      ${label}
      <p class="event-row-summary">${text().noUpcoming}</p>
      <div class="event-row-actions">${allEvents}</div>
    `
    return
  }
  const { event, key } = record
  const content = event[state.language]
  const poster = event.cover || event.videos?.[0]
  heroEvent.innerHTML = /* HTML */ `
    ${label}
    ${poster
      ? /* HTML */ `
          <button
            type="button"
            class="hero-event-preview"
            data-details="${key}"
            aria-haspopup="dialog"
            aria-label="${escape(`${text().details}: ${content.cardTitle}`)}"
          >
            <img
              src="${mediaPath}/${poster.file}.jpg"
              width="${poster.portrait ? 714 : 1280}"
              height="${poster.portrait ? 1280 : 714}"
              alt=""
              decoding="async"
              fetchpriority="high"
            />
          </button>
        `
      : ''}
    <time class="event-card-date" datetime="${record.date}">
      ${escape(eventDate(record))}${event.time ? ` · ${escape(event.time)}` : ''}
    </time>
    <h2 class="font-display">${escape(content.cardTitle)}</h2>
    <p class="event-row-summary">${escape(content.summary)}</p>
    <div class="event-row-actions">
      <button type="button" class="event-text-button" data-details="${key}" aria-haspopup="dialog">
        ${text().details}
        <span class="sr-only">: ${escape(content.cardTitle)}</span>
      </button>
      ${allEvents}
    </div>
  `
}

function eventRow(record, compact = false) {
  const { event, date, key } = record
  const content = event[state.language]
  const meta = [event.time, event.venue?.[state.language]].filter(Boolean).join(' · ')
  const poster = event.cover || event.videos?.[0]
  return /* HTML */ `
    <li class="${compact ? 'event-row' : 'event-card'}" data-type="${event.type}">
      ${compact
        ? /* HTML */ `
            <time class="event-stamp" datetime="${date}">
              <strong>${format(date, { day: '2-digit' })}</strong>
              <span>${format(date, { month: 'short', year: 'numeric' })}</span>
            </time>
          `
        : poster
          ? /* HTML */ `
              <button
                type="button"
                class="event-preview"
                data-details="${key}"
                aria-haspopup="dialog"
                aria-label="${escape(`${text().details}: ${content.cardTitle}`)}"
              >
                <img
                  src="${mediaPath}/${poster.file}.jpg"
                  width="${poster.portrait ? 714 : 1280}"
                  height="${poster.portrait ? 1280 : 714}"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </button>
            `
          : ''}
      <div class="event-row-copy">
        <div class="event-tags">
          ${kind(event)}${compact && event.tentative
            ? /* HTML */ `
                <span class="event-note">${text().tentative}</span>
              `
            : ''}
        </div>
        ${compact
          ? ''
          : /* HTML */ `
              <time class="event-card-date" datetime="${date}">${escape(eventDate(record))}</time>
            `}
        <h3 class="font-display">${escape(content.cardTitle)}</h3>
        ${meta
          ? /* HTML */ `
              <p class="event-row-meta">${escape(meta)}</p>
            `
          : ''}
        <p class="event-row-summary">${escape(content.summary)}</p>
        <div class="event-row-actions">
          <button
            type="button"
            class="event-text-button"
            data-details="${key}"
            aria-haspopup="dialog"
          >
            ${text().details}
            <span class="sr-only">: ${escape(content.cardTitle)}</span>
          </button>
          ${date >= todayKey()
            ? /* HTML */ `
                <a class="event-primary" href="#kontakt">
                  ${text().signup}
                  <span class="sr-only">: ${escape(content.cardTitle)}</span>
                </a>
              `
            : ''}
        </div>
      </div>
    </li>
  `
}

function emptyState(past = false) {
  return /* HTML */ `
    <div class="events-empty">
      <p>${past ? text().noPast : text().noUpcoming}</p>
      ${!past
        ? /* HTML */ `
            ${state.type !== 'planning'
              ? /* HTML */ `
                  <p>${text().welcome}</p>
                `
              : ''}
            <a class="event-primary" href="#mitmachen">${text().join}</a>
          `
        : ''}
    </div>
  `
}

function calendarPreview() {
  const dates = previewDates().slice(0, 3)
  return /* HTML */ `
    <aside class="calendar-upcoming" aria-labelledby="next-events-title">
      <h3 id="next-events-title" class="font-display">${previewHeading()}</h3>
      ${dates.length
        ? /* HTML */ `
            <button type="button" class="event-primary" data-jump-date="${dates[0].date}">
              ${previewJump()}
            </button>
            <ul class="next-events">
              ${dates
                .map(
                  (record) => /* HTML */ `
                    <li>
                      ${kind(record.event)}
                      <button
                        type="button"
                        class="event-title-link"
                        data-details="${record.key}"
                        aria-haspopup="dialog"
                      >
                        ${escape(record.event[state.language].cardTitle)}
                      </button>
                      <p>${eventDate(record)}</p>
                    </li>
                  `,
                )
                .join('')}
            </ul>
          `
        : emptyState(state.period === 'past')}
    </aside>
  `
}

function calendar() {
  const entries = filtered()
  const prefix = dateKey(state.month).slice(0, 7)
  const monthEntries = entries.filter((record) => record.date.startsWith(prefix))
  const dayEntries = state.day
    ? monthEntries.filter((record) => record.date === state.day)
    : monthEntries
  const monthTitle = format(dateKey(state.month), { month: 'long', year: 'numeric' })
  const monthLabel = (step) =>
    format(dateKey(new Date(state.month.getFullYear(), state.month.getMonth() + step, 1)), {
      month: 'long',
      year: 'numeric',
    })
  const first = previewDates()[0]
  const peek = first
    ? /* HTML */ `
        <div class="calendar-peek">
          <div>
            <p class="event-note">${previewHeading()}</p>
            <p>${eventDate(first)}</p>
          </div>
          <button
            type="button"
            class="event-primary"
            data-jump-date="${first.date}"
            aria-label="${previewJump()}"
          >
            ${text().show}
          </button>
        </div>
      `
    : ''
  const focusDate = state.day || (todayKey().startsWith(prefix) ? todayKey() : dateKey(state.month))
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const key = dateKey(new Date(2024, 0, index + 1))
    return /* HTML */ `
      <th scope="col">
        <abbr title="${format(key, { weekday: 'long' })}">
          ${format(key, { weekday: 'short' })}
        </abbr>
      </th>
    `
  }).join('')
  const rows = calendarRows(state.month.getFullYear(), state.month.getMonth())
    .map(
      (week) => /* HTML */ `
        <tr>
          ${week
            .map((key) => {
              if (!key) return '<td></td>'
              const matches = monthEntries.filter((record) => record.date === key)
              const types = [...new Set(matches.map((record) => record.event.type))]
              const label = `${format(key)}${matches.length ? `, ${text().countLabel}: ${matches.length}, ${types.map((type) => text()[type]).join(', ')}` : ''}`
              return /* HTML */ `
                <td>
                  <button
                    type="button"
                    class="calendar-day"
                    data-day="${key}"
                    ${types.length
                      ? ` data-event-kind="${types.length > 1 ? 'mixed' : types[0]}"`
                      : ''}
                    tabindex="${key === focusDate ? 0 : -1}"
                    aria-label="${escape(label)}"
                    aria-pressed="${key === state.day}"
                    ${key === todayKey() ? ' aria-current="date"' : ''}
                  >
                    <span>${parseDate(key).getDate()}</span>
                    ${matches.length > 1
                      ? /* HTML */ `
                          <small class="calendar-count" aria-hidden="true">${matches.length}</small>
                        `
                      : ''}
                  </button>
                </td>
              `
            })
            .join('')}
        </tr>
      `,
    )
    .join('')
  return /* HTML */ `
    <div class="calendar-layout">
      ${peek}
      <div class="calendar-month">
        <div class="calendar-toolbar">
          <h3 id="calendar-month-title" class="font-display" aria-live="polite" aria-atomic="true">
            ${monthTitle}
          </h3>
          <div class="calendar-controls">
            <button
              type="button"
              class="event-control"
              data-calendar-step="-1"
              aria-label="${text().previous}: ${monthLabel(-1)}"
            >
              ${text().previous}
            </button>
            <button type="button" class="event-control" data-calendar-today>${text().today}</button>
            <button
              type="button"
              class="event-control"
              data-calendar-step="1"
              aria-label="${text().next}: ${monthLabel(1)}"
            >
              ${text().next}
            </button>
          </div>
        </div>
        <table class="calendar-grid" aria-labelledby="calendar-month-title">
          <thead><tr>${weekdays}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p class="calendar-legend">
          <span>
            <i class="filter-dot" data-type="activity" aria-hidden="true"></i>
            ${text().activity}
          </span>
          <span>
            <i class="filter-dot" data-type="planning" aria-hidden="true"></i>
            ${text().planning}
          </span>
        </p>
        <section class="calendar-selection" aria-labelledby="calendar-selection-title">
          <h4 id="calendar-selection-title" class="font-display">
            ${state.day ? format(state.day) : text().monthEvents}
          </h4>
          ${dayEntries.length
            ? /* HTML */ `
                <ul class="events-list">
                  ${dayEntries.map((record) => eventRow(record, true)).join('')}
                </ul>
              `
            : /* HTML */ `
                <p class="calendar-empty">${state.day ? text().dayEmpty : state.period === 'past' ? text().monthPastEmpty : text().monthEmpty}</p>
              `}
        </section>
      </div>
      ${calendarPreview()}
    </div>
  `
}

function updateSwitches() {
  hub.querySelectorAll('.event-switch').forEach((group) => {
    const active = group.querySelector('button[aria-selected="true"], button[aria-pressed="true"]')
    group.style.setProperty('--switch-left', `${active.offsetLeft}px`)
    group.style.setProperty('--switch-width', `${active.offsetWidth}px`)
  })
}

const switchSizes = new ResizeObserver(updateSwitches)
hub.querySelectorAll('.event-switch').forEach((group) => switchSizes.observe(group))

function renderPanel() {
  const mode = state.view === 'calendar' ? 'calendar' : 'list'
  pagination.hidden = true
  hub.querySelectorAll('[data-mode]').forEach((button) => {
    const active = button.dataset.mode === mode
    button.setAttribute('aria-selected', String(active))
    button.tabIndex = active ? 0 : -1
  })
  hub
    .querySelectorAll('[data-view]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.view === state.period)),
    )
  hub
    .querySelectorAll('[data-type-filter]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.typeFilter === state.type)),
    )
  updateSwitches()
  panel.setAttribute('aria-labelledby', `events-tab-${mode}`)
  document.getElementById('planning-intro').hidden = state.type !== 'planning'
  if (state.view === 'calendar') panel.innerHTML = calendar()
  else {
    const entries = overview(occurrences, state.view, todayKey(), state.type)
    const initial = singleColumn.matches ? 2 : 4
    const shown = Math.min(initial + state.extra, entries.length)
    panel.innerHTML = entries.length
      ? /* HTML */ `
          <ul class="events-list events-cards">
            ${entries
              .slice(0, shown)
              .map((record) => eventRow(record))
              .join('')}
          </ul>
        `
      : emptyState(state.view === 'past')
    pagination.hidden = entries.length <= initial
    pagination.querySelector('[data-events-count]').textContent = text().shown(
      shown,
      entries.length,
    )
    pagination.querySelector('[data-events-more]').hidden = shown === entries.length
    pagination.querySelector('[data-events-collapse]').hidden = shown <= initial
  }
  document.getElementById('events-footnote').textContent =
    state.period === 'past' ? text().timezone : `${text().contactHint} ${text().timezone}`
}

singleColumn.addEventListener('change', () => {
  if (state.view !== 'calendar') renderPanel()
})

function renderAnnouncements() {
  notices.innerHTML = announcements
    .map(
      (item) => /* HTML */ `
        <article class="event-card" data-type="notice">
          <button
            type="button"
            class="event-preview"
            data-details="${item.id}"
            aria-haspopup="dialog"
            aria-label="${escape(`${text().details}: ${item[state.language].cardTitle}`)}"
          >
            <img
              src="${mediaPath}/${item.videos[0].file}.jpg"
              width="714"
              height="1280"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </button>
          <div class="event-row-copy">
            <div class="event-tags"><span class="event-kind">${text().announcement}</span></div>
            <h3 class="font-display">${escape(item[state.language].cardTitle)}</h3>
            <p class="event-row-summary">${escape(item[state.language].summary)}</p>
            <div class="event-row-actions">
              <button
                type="button"
                class="event-text-button"
                data-details="${item.id}"
                aria-haspopup="dialog"
              >
                ${text().details}
                <span class="sr-only">: ${escape(item[state.language].cardTitle)}</span>
              </button>
              <a class="event-primary" href="${escape(item.contact.href)}">
                ${escape(item.contact[state.language])}
              </a>
            </div>
          </div>
        </article>
      `,
    )
    .join('')
}

function renderDetails(record) {
  const item = record.event
  const content = item[state.language]
  const status = dialog.querySelector('[data-event-status]')
  status.dataset.type = record.announcement ? 'notice' : item.type
  status.textContent = record.announcement ? text().announcement : text()[item.type]
  const date = dialog.querySelector('time')
  date.hidden = !record.date
  if (record.date) date.dateTime = record.date
  else date.removeAttribute('datetime')
  date.textContent = record.date ? `${eventDate(record)}${item.time ? ` · ${item.time}` : ''}` : ''
  dialog.querySelector('h3').textContent = content.title
  dialog.querySelector('[data-event-description]').textContent = content.description
  dialog.querySelector('[data-event-meta]').innerHTML = content.meta
    .map(
      ([name, value]) => /* HTML */ `
        <div>
          <dt>${escape(name)}</dt>
          <dd>${escape(value)}</dd>
        </div>
      `,
    )
    .join('')
  contact.hidden = !record.announcement && record.date < todayKey()
  contact.href = record.announcement ? item.contact.href : '#kontakt'
  contact.textContent = record.announcement ? item.contact[state.language] : text().signup
  document.getElementById('event-contact-note').hidden = contact.hidden
  document.getElementById('event-contact-note').textContent = text().contactHint
  gallery.render(item, state.language)
  media.innerHTML = item.videos
    .map(
      (video) => /* HTML */ `
        <figure>
          <video
            controls
            playsinline
            preload="none"
            aria-label="${escape(video[state.language])}"
            style="aspect-ratio: ${video.portrait ? '9 / 16' : '16 / 9'}"
            poster="${mediaPath}/${video.file}.jpg"
            src="${mediaPath}/${video.file}.mp4"
          ></video>
          <figcaption>${escape(video[state.language])} · ${video.duration}</figcaption>
        </figure>
      `,
    )
    .join('')
}

export function renderEvents(language) {
  state.language = language === 'uk' ? 'uk' : 'de'
  renderHeroEvent()
  renderPanel()
  renderAnnouncements()
  if (dialog.open && state.record) renderDetails(state.record)
}

function focusDay(key, scroll = false) {
  panel.querySelector(`[data-day="${key}"]`)?.focus({ preventScroll: !scroll })
}

function moveMonth(step) {
  state.month = new Date(state.month.getFullYear(), state.month.getMonth() + step, 1, 12)
  state.day = null
}

document.addEventListener('click', (event) => {
  const button = event.target.closest?.(
    '[data-details], [data-mode], [data-view], [data-type-filter], [data-calendar-step], [data-calendar-today], [data-jump-date], [data-day], [data-events-more], [data-events-collapse], [data-show-events]',
  )
  if (!button) return
  if (button.hasAttribute('data-show-events')) {
    state.view = state.period = 'upcoming'
    state.type = 'all'
    state.extra = 0
    renderPanel()
    return
  }
  if (button.hasAttribute('data-details')) {
    state.record = records.get(button.dataset.details)
    if (!state.record) return
    renderDetails(state.record)
    dialog.showModal()
    document.getElementById('event-dialog-body').scrollTop = 0
    return
  }
  if (button.matches('[data-events-more], [data-events-collapse]')) {
    const previousCount = panel.querySelectorAll('.event-card').length
    const collapse = button.hasAttribute('data-events-collapse')
    state.extra = collapse ? 0 : state.extra + 2
    renderPanel()
    const target = collapse
      ? pagination.querySelector('[data-events-more]')
      : panel.querySelectorAll('.event-card')[previousCount]?.querySelector('[data-details]')
    target?.focus({ preventScroll: !collapse })
    return
  }
  if (button.matches('[data-mode], [data-view], [data-type-filter]')) state.extra = 0
  if (button.hasAttribute('data-mode'))
    state.view = button.dataset.mode === 'calendar' ? 'calendar' : state.period
  if (button.hasAttribute('data-view')) {
    state.period = button.dataset.view
    if (state.view === 'calendar') {
      const date = parseDate(previewDates()[0]?.date || todayKey())
      state.month = new Date(date.getFullYear(), date.getMonth(), 1, 12)
      state.day = null
    } else state.view = state.period
  }
  if (button.hasAttribute('data-type-filter')) state.type = button.dataset.typeFilter
  if (button.hasAttribute('data-calendar-step')) moveMonth(Number(button.dataset.calendarStep))
  if (button.hasAttribute('data-calendar-today')) {
    state.day = todayKey()
    const date = parseDate(state.day)
    state.month = new Date(date.getFullYear(), date.getMonth(), 1, 12)
  }
  const selected = button.dataset.day || button.dataset.jumpDate
  if (selected) {
    state.day = selected
    const date = parseDate(selected)
    state.month = new Date(date.getFullYear(), date.getMonth(), 1, 12)
  }
  renderPanel()
  if (selected) focusDay(selected, button.hasAttribute('data-jump-date'))
  else if (button.hasAttribute('data-calendar-step'))
    panel
      .querySelector(`[data-calendar-step="${button.dataset.calendarStep}"]`)
      ?.focus({ preventScroll: true })
  else if (button.hasAttribute('data-calendar-today'))
    panel.querySelector('[data-calendar-today]')?.focus({ preventScroll: true })
})

hub.addEventListener('keydown', (event) => {
  const tab = event.target.closest('.event-switch button')
  if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
    event.preventDefault()
    const tabs = [...tab.closest('.event-switch').querySelectorAll('button')]
    const index =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    tabs[index].focus()
    tabs[index].click()
    return
  }
  const day = event.target.closest('[data-day]')
  if (
    !day ||
    ![
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp',
      'ArrowDown',
      'Home',
      'End',
      'PageUp',
      'PageDown',
    ].includes(event.key)
  )
    return
  event.preventDefault()
  const date = parseDate(day.dataset.day)
  const weekday = (date.getDay() + 6) % 7
  const deltas = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -7,
    ArrowDown: 7,
    Home: -weekday,
    End: 6 - weekday,
  }
  if (event.key.startsWith('Page')) {
    const month = new Date(
      date.getFullYear(),
      date.getMonth() + (event.key === 'PageDown' ? 1 : -1),
      1,
      12,
    )
    date.setFullYear(
      month.getFullYear(),
      month.getMonth(),
      Math.min(date.getDate(), new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()),
    )
    state.day = dateKey(date)
  } else state.day = addDays(day.dataset.day, deltas[event.key])
  const next = parseDate(state.day)
  state.month = new Date(next.getFullYear(), next.getMonth(), 1, 12)
  renderPanel()
  focusDay(state.day)
})

dialog.addEventListener(
  'play',
  (event) => {
    dialog.querySelectorAll('video').forEach((video) => {
      if (video !== event.target) video.pause()
    })
  },
  true,
)
dialog.addEventListener('close', () => {
  dialog.querySelectorAll('video').forEach((video) => {
    video.pause()
    video.removeAttribute('src')
    video.load()
  })
  media.replaceChildren()
  gallery.clear()
})
contact.addEventListener('click', () => dialog.close())
