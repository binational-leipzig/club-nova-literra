# Club Nova LiTerra

Bilingual German/Ukrainian static website with a home page and an event page at `/events/`.
Use Node.js 22, as specified in `.node-version`.

## Development and verification

```sh
npm ci
npm run dev
```

Before publishing:

```sh
npm test
npm run build
npm run preview
```

The build produces `dist/` and verifies that both HTML pages have their local resources and
that every public asset has been copied unchanged. Tests check the event calendar, preview
selection, and the availability of all event media.

## Events and media

Edit `src/events-data.js`. Each event has a unique `id`, a date in `YYYY-MM-DD` format,
a type (`activity` or `planning`), and German (`de`) and Ukrainian (`uk`) content.
Dates and times are displayed for Leipzig. Events with `repeatEveryDays` also require an
`endDate`. Announcements have no calendar date and appear in the participation section.

For events available on request, set `date: null` and `time: null`, without `repeatEveryDays`
or `endDate`. They remain in the upcoming list with a localized on-request label and do not
occupy a calendar date. Once a date is confirmed, enter it in `YYYY-MM-DD` format.

For a confirmed date with a time available on request, keep `time: null` and set
`timeOnRequest: true`. This displays the localized label on cards, on the home page,
and in event details. Remove the flag when setting a specific time. Venue labels and
the corresponding detail rows are localized in each event's content.

The 2027 Thursday schedule starts with the video workshop on January 7. Club meetings
(`planning`) begin January 14 and alternate every 14 days with the writing workshop
beginning January 21. Both recurring series end in December 2027; the video workshop
is a single event. When changing either series, keep the dates free of overlaps.

Preview priority is: explicit `cover`, first video poster, first gallery photo, shared
`public/media/event-placeholder.png`. Events without their own media use the shared cover
automatically, both on the home page and in the event list.

- Posters: `public/media/aktuelles/<file>.jpg`.
- Videos: `public/media/aktuelles/<file>.mp4`, with a matching JPG poster.
- Gallery photos: `public/media/events/<event-id>/<file>.webp`.
- Gallery thumbnails: `public/media/events/<event-id>/<file>-thumb.webp`.

Keep the original photos and the matching thumbnails together when replacing gallery media.

## Publishing to STRATO over SFTP

The site is built locally and served as static files. Upload the **contents of `dist/`**
to the directory assigned to `nova-literra.binational-leipzig.de`:

```text
assets/
events/
fonts/
media/
index.html
```

Save a copy of the current hosted files before an update. Upload `assets/`, `fonts/`, and
`media/` first, then `events/` and `index.html`. Merge folders and replace matching files.
The uploaded `index.html` should be directly inside the domain's document directory.
Retain hosting configuration files and older hashed assets during the initial upload.

Check the home page and `/events/` after uploading, including language switching, past events,
the calendar, and event photos. A Git merge updates the repository; the SFTP upload publishes
that version on STRATO.
