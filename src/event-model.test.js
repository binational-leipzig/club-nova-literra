import test from 'node:test'
import assert from 'node:assert/strict'
import {
  addDays,
  calendarRows,
  expandEvents,
  overview,
  periodOccurrences,
  todayKey,
} from './event-model.js'
import { events, announcements } from './events-data.js'

test('real series expands into separate tentative meetings, with no announcements', () => {
  const records = expandEvents(events)
  const workshop = records.filter((record) => record.event.id === 'writing-workshop')
  assert.deepEqual(
    workshop.slice(0, 3).map((record) => record.date),
    ['2027-01-21', '2027-02-04', '2027-02-18'],
  )
  assert.equal(workshop.at(-1).date, '2027-12-23')
  assert.ok(workshop.every((record) => record.event.tentative))
  assert.equal(new Set(records.map((record) => record.key)).size, records.length)
  assert.ok(!records.some((record) => announcements.some((item) => item.id === record.event.id)))
})

test('upcoming overview crosses month boundaries and does not duplicate a series', () => {
  const records = expandEvents(events)
  assert.deepEqual(
    overview(records, 'upcoming', '2026-12-01').map((record) => record.date),
    ['2026-12-03', '2027-01-21', null],
  )
  assert.deepEqual(
    overview(records, 'upcoming', '2027-01-22').map((record) => record.date),
    ['2027-02-04', null],
  )
  assert.deepEqual(
    overview(records, 'past', '2026-12-01').map((record) => record.date),
    ['2026-11-25'],
  )
})

test('подія за запитом лишається в майбутніх, але не займає дату в календарі', () => {
  const records = expandEvents(events)
  const requested = records.find((record) => record.event.id === 'vbl-video-workshop')
  assert.equal(requested.date, null)
  assert.equal(requested.event.time, null)
  assert.equal(requested.event.venue.uk, 'Місце — за запитом')
  assert.equal(requested.event.venue.de, 'Ort auf Anfrage')
  assert.ok(overview(records, 'upcoming', '2028-01-01', 'activity').includes(requested))
  assert.ok(!overview(records, 'upcoming', '2026-12-09', 'planning').includes(requested))
  for (const period of ['past', 'upcoming']) {
    assert.ok(!periodOccurrences(records, period, '2026-12-09').includes(requested))
  }
  assert.ok(!overview(records, 'past', '2028-01-01').includes(requested))
  assert.ok(!records.some((record) => record.date === '2026-12-10'))
})

test('подія без дати проходить перевірку типу, повторення та унікальності', () => {
  const requested = { id: 'on-request', type: 'activity', date: null }
  assert.throws(() => expandEvents([{ ...requested, type: 'other' }]), /Invalid type/)
  assert.throws(
    () => expandEvents([{ ...requested, repeatEveryDays: 14, endDate: '2027-12-31' }]),
    /Подія за запитом/,
  )
  assert.throws(() => expandEvents([requested, requested]), /unique id/)
})

test('planning and activity stay separate without filtering out a shared day', () => {
  const records = expandEvents([
    { id: 'public', type: 'activity', date: '2027-01-21' },
    { id: 'ideas', type: 'planning', date: '2027-01-21' },
  ])
  assert.deepEqual(
    overview(records, 'upcoming', '2027-01-21', 'planning').map((record) => record.event.id),
    ['ideas'],
  )
  assert.equal(overview(records, 'upcoming', '2027-01-21', 'activity').length, 1)
  assert.equal(overview(records, 'upcoming', '2027-01-21', 'all').length, 2)
})

test('calendar periods keep every matching date and include today only in upcoming', () => {
  const records = expandEvents([
    {
      id: 'public',
      type: 'activity',
      date: '2027-01-20',
      endDate: '2027-01-22',
      repeatEveryDays: 1,
    },
    { id: 'ideas', type: 'planning', date: '2027-01-21' },
  ])
  assert.deepEqual(
    periodOccurrences(records, 'past', '2027-01-21').map((record) => record.key),
    ['public@2027-01-20'],
  )
  assert.deepEqual(
    periodOccurrences(records, 'upcoming', '2027-01-21', 'activity').map((record) => record.key),
    ['public@2027-01-21', 'public@2027-01-22'],
  )
  assert.deepEqual(
    periodOccurrences(records, 'upcoming', '2027-01-21', 'planning').map((record) => record.key),
    ['ideas@2027-01-21'],
  )
  assert.equal(periodOccurrences(records, 'past', '2027-01-21', 'planning').length, 0)
  assert.equal(periodOccurrences(records, 'upcoming', '2027-01-21').length, 3)
})

test('calendar is Monday-first and handles Sunday starts, leap years and year changes', () => {
  assert.deepEqual(calendarRows(2026, 10)[0], [null, null, null, null, null, null, '2026-11-01'])
  assert.ok(calendarRows(2028, 1).flat().includes('2028-02-29'))
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(addDays('2027-03-25', 14), '2027-04-08')
  assert.equal(todayKey(new Date('2026-12-01T23:30:00Z')), '2026-12-02')
})

test('invalid edit cannot create an endless series or duplicate record keys', () => {
  assert.throws(
    () => expandEvents([{ id: 'bad', type: 'activity', date: '2027-02-30' }]),
    /Invalid dates/,
  )
  assert.throws(
    () =>
      expandEvents([
        {
          id: 'bad',
          type: 'planning',
          date: '2027-01-21',
          endDate: '2027-12-31',
          repeatEveryDays: -1,
        },
      ]),
    /repeatEveryDays/,
  )
  assert.throws(
    () =>
      expandEvents([
        { id: 'same', type: 'activity', date: '2027-01-21' },
        { id: 'same', type: 'activity', date: '2027-01-22' },
      ]),
    /unique id/,
  )
})
