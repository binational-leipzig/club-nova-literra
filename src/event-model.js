export const parseDate = (key) => new Date(`${key}T12:00:00`)
export const dateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
export const todayKey = (now = new Date()) =>
  now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' })

export function addDays(key, amount) {
  const date = parseDate(key)
  date.setDate(date.getDate() + amount)
  return dateKey(date)
}

export function expandEvents(events) {
  const ids = new Set()
  return events
    .flatMap((event) => {
      if (!event.id || ids.has(event.id)) throw new Error('Each event needs a unique id')
      ids.add(event.id)
      const step = event.repeatEveryDays || 0
      if (!['activity', 'planning'].includes(event.type) || !Number.isInteger(step) || step < 0) {
        throw new Error(`Invalid type or repeatEveryDays for ${event.id}`)
      }
      if (event.date === null) {
        if (step || event.endDate) {
          throw new Error(`An on-request event cannot have repeatEveryDays or endDate: ${event.id}`)
        }
        return [{ key: `${event.id}@on-request`, event, date: null }]
      }
      const end = step ? event.endDate : event.date
      if (
        dateKey(parseDate(event.date)) !== event.date ||
        dateKey(parseDate(end)) !== end ||
        end < event.date
      ) {
        throw new Error(`Invalid dates for ${event.id}`)
      }
      const dates = []
      for (let date = event.date; date <= end; date = addDays(date, step)) {
        dates.push({ key: `${event.id}@${date}`, event, date })
        if (!step) break
      }
      return dates
    })
    .sort((a, b) => (a.date === b.date ? 0 : !a.date ? 1 : !b.date ? -1 : a.date.localeCompare(b.date)))
}

export function filterOccurrences(occurrences, type = 'all') {
  return occurrences.filter(({ event }) => type === 'all' || event.type === type)
}

export function periodOccurrences(occurrences, period, today, type = 'all') {
  return filterOccurrences(occurrences, type).filter(
    ({ date }) => date && (period === 'past' ? date < today : date >= today),
  )
}

export function nextFeaturedEvent(occurrences, today) {
  return occurrences.find(({ date, event }) => date && date >= today && event.showInHero !== false)
}

// One overview row per event series; the calendar keeps every individual date.
export function overview(occurrences, period, today, type = 'all') {
  const dates = periodOccurrences(occurrences, period, today, type)
  if (period === 'past') dates.reverse()
  else dates.push(...filterOccurrences(occurrences, type).filter(({ date }) => date === null))
  const seen = new Set()
  return dates.filter(({ event }) => {
    if (seen.has(event.id)) return false
    seen.add(event.id)
    return true
  })
}

export function calendarRows(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const count = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1
    return day > 0 && day <= count ? dateKey(new Date(year, month, day)) : null
  })
  return Array.from({ length: cells.length / 7 }, (_, row) => cells.slice(row * 7, row * 7 + 7))
}
