import test from 'node:test'
import assert from 'node:assert/strict'
import {
  addDays,
  calendarRows,
  expandEvents,
  nextFeaturedEvent,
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
    ['2026-12-03', '2026-12-17', '2027-01-07', '2027-01-14', '2027-01-21'],
  )
  assert.deepEqual(
    overview(records, 'upcoming', '2027-01-22').map((record) => record.date),
    ['2027-01-28', '2027-02-04'],
  )
  assert.deepEqual(
    overview(records, 'past', '2026-12-01').map((record) => record.date),
    ['2026-11-25'],
  )
})

test('on-request events stay upcoming without occupying a calendar date', () => {
  const records = expandEvents([
    {
      id: 'requested-workshop',
      date: null,
      type: 'activity',
      time: null,
      venue: { uk: 'Місце — за запитом', de: 'Ort auf Anfrage' },
    },
  ])
  const requested = records[0]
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

test('the video workshop has a confirmed January date with time and venue on request', () => {
  const records = expandEvents(events)
  const workshop = records.find((record) => record.event.id === 'vbl-video-workshop')
  assert.equal(workshop.date, '2027-01-07')
  assert.ok(!workshop.event.tentative)
  assert.equal(workshop.event.time, null)
  assert.equal(workshop.event.timeOnRequest, true)
  assert.equal(workshop.event.venue.uk, 'Місце — за запитом')
  assert.equal(workshop.event.venue.de, 'Ort auf Anfrage')
  assert.ok(periodOccurrences(records, 'upcoming', '2027-01-07', 'activity').includes(workshop))
  assert.ok(periodOccurrences(records, 'past', '2027-01-08', 'activity').includes(workshop))
  assert.ok(!overview(records, 'upcoming', '2027-01-08').includes(workshop))
  assert.ok(!records.some((record) => record.date === '2026-12-10'))
})

test('every 2027 Thursday has one club or workshop meeting without overlapping series', () => {
  const schedule = expandEvents(events).filter(({ date }) => date?.startsWith('2027-'))
  assert.equal(schedule.length, 52)
  for (let date = '2027-01-07'; date <= '2027-12-31'; date = addDays(date, 7)) {
    assert.equal(schedule.filter((record) => record.date === date).length, 1, date)
  }
  assert.deepEqual(
    schedule.slice(0, 6).map(({ date, event }) => [date, event.id]),
    [
      ['2027-01-07', 'vbl-video-workshop'],
      ['2027-01-14', 'thursday-club'],
      ['2027-01-21', 'writing-workshop'],
      ['2027-01-28', 'thursday-club'],
      ['2027-02-04', 'writing-workshop'],
      ['2027-02-11', 'thursday-club'],
    ],
  )
  const club = schedule.filter(({ event }) => event.id === 'thursday-club')
  assert.equal(club.length, 26)
  assert.equal(club.at(-1).date, '2027-12-30')
  assert.ok(club.every(({ event }) => event.type === 'planning' && event.timeOnRequest))
  assert.equal(club[0].event.time, null)
  assert.equal(club[0].event.venue.uk, 'Місце — за запитом')
  assert.equal(club[0].event.venue.de, 'Ort auf Anfrage')
  assert.equal(overview(schedule, 'upcoming', '2026-12-11', 'planning').length, 1)
})

test('routine meetings stay in the calendar without taking the home-page preview', () => {
  const records = expandEvents(events)
  assert.equal(nextFeaturedEvent(records, '2027-01-08').event.id, 'writing-workshop')
  assert.equal(nextFeaturedEvent(records, '2027-01-22').date, '2027-02-04')
  assert.equal(nextFeaturedEvent(records, '2027-12-24'), undefined)
  assert.ok(
    periodOccurrences(records, 'upcoming', '2027-12-24').some(
      ({ event }) => event.id === 'thursday-club',
    ),
  )
})

test('undated events validate type, recurrence and unique identifiers', () => {
  const requested = { id: 'on-request', type: 'activity', date: null }
  assert.throws(() => expandEvents([{ ...requested, type: 'other' }]), /Invalid type/)
  assert.throws(
    () => expandEvents([{ ...requested, repeatEveryDays: 14, endDate: '2027-12-31' }]),
    /An on-request event/,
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
