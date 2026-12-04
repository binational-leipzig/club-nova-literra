// Edit events and announcements here. Dates use YYYY-MM-DD.
// Event type: activity (events/classes) or planning (create together).
// repeatEveryDays expands a series until endDate; tentative applies to every date.
// Announcements have no calendar date and are shown separately.
// cover uses a poster from public/media/aktuelles without adding a video.
export const events = [
  // Demo events: remove these two demo-* objects when the preview is no longer needed.
  {
    id: 'demo-conversation',
    demo: true,
    type: 'activity',
    date: '2026-12-09',
    time: '18:00–19:30',
    venue: { de: 'Clubraum (Demo)', uk: 'Простір клубу (демо)' },
    cover: { file: 'promo-club-nova-literra', portrait: true },
    videos: [],
    de: {
      cardTitle: 'Demo: Gesprächsrunde',
      title: 'Demo: Gesprächsrunde auf Deutsch und Ukrainisch',
      summary: 'Neue Leute kennenlernen, Geschichten teilen und miteinander ins Gespräch kommen.',
      description:
        'Eine offene Gesprächsrunde für alle, die neue Menschen kennenlernen und sich auf Deutsch und Ukrainisch austauschen möchten. Dieser Eintrag zeigt nur das Design — es ist kein echter Termin.',
      meta: [
        ['Format', 'Offene Gesprächsrunde'],
        ['Hinweis', 'Demotermin zur Vorschau des Designs.'],
      ],
    },
    uk: {
      cardTitle: 'Демо: розмовний клуб',
      title: 'Демо: розмовний клуб українською та німецькою',
      summary: 'Знайомимося, ділимося історіями та спілкуємося українською й німецькою.',
      description:
        'Відкрита зустріч для всіх, хто хоче познайомитися з новими людьми та поспілкуватися українською й німецькою. Це демонстраційний запис для перегляду дизайну, а не справжня подія.',
      meta: [
        ['Формат', 'Відкрита розмовна зустріч'],
        ['Примітка', 'Демонстраційна подія для перегляду дизайну.'],
      ],
    },
  },
  {
    id: 'demo-planning',
    demo: true,
    type: 'planning',
    date: '2026-12-16',
    time: '18:00–19:00',
    venue: { de: 'Clubraum (Demo)', uk: 'Простір клубу (демо)' },
    cover: { file: 'short-promo-nova-literra', portrait: true },
    videos: [],
    de: {
      cardTitle: 'Demo: Wintertreffen gemeinsam planen',
      title: 'Demo: Ideen für unsere nächsten Wintertreffen',
      summary: 'Ideen für Workshops und Ausflüge sammeln — alle können mitgestalten.',
      description:
        'Bring deine Ideen für Workshops, Ausflüge und kreative Treffen mit. Wir überlegen gemeinsam, was wir umsetzen möchten. Du kannst auch beim ersten Besuch mitplanen. Dieser Eintrag zeigt nur das Design — es ist kein echter Termin.',
      meta: [
        ['Für wen', 'Alle, die Veranstaltungen mitgestalten möchten'],
        ['Hinweis', 'Demotermin zur Vorschau des Designs.'],
      ],
    },
    uk: {
      cardTitle: 'Демо: плануємо зимові зустрічі',
      title: 'Демо: разом плануємо наступні зимові зустрічі',
      summary: 'Принось ідеї для воркшопів та екскурсій — долучитися може кожен.',
      description:
        'Обговорюємо ідеї для воркшопів, екскурсій і творчих зустрічей та разом обираємо, що втілити. Можна долучитися навіть уперше. Це демонстраційний запис для перегляду дизайну, а не справжня подія.',
      meta: [
        ['Для кого', 'Для всіх, хто хоче створювати події разом'],
        ['Примітка', 'Демонстраційна подія для перегляду дизайну.'],
      ],
    },
  },
  {
    date: '2027-01-21',
    endDate: '2027-12-31',
    tentative: true,
    de: {
      cardTitle: 'Schreibwerkstatt: Ein neuer Anfang',
      title: 'Ein neuer Anfang: Schreibe deine eigene künstlerische Geschichte',
      summary: 'Eigene Geschichten schreiben — mit Margaryta Surzhenko.',
      description:
        'Hast du das Gefühl, dass du etwas zu sagen hast? In unserer Schreibwerkstatt mit der ukrainischen Schriftstellerin Margaryta Surzhenko schreiben wir gemeinsam eigene Geschichten.',
      meta: [
        ['Rhythmus', 'Ab Januar 2027, donnerstags — alle zwei Wochen'],
        ['Leitung', 'Margaryta Surzhenko'],
      ],
    },
    uk: {
      cardTitle: 'Письменницька майстерня',
      title: 'Новий початок: напиши свою художню історію',
      summary: 'Пишемо власні історії разом із Маргаритою Сурженко.',
      description:
        'Відчуваєш, що тобі є що сказати? У нашій письменницькій майстерні з українською письменницею Маргаритою Сурженко ми разом писатимемо власні історії.',
      meta: [
        ['Розклад', 'З січня 2027 року, по четвергах — раз на два тижні'],
        ['Ведуча', 'Маргарита Сурженко'],
      ],
    },
    videos: [
      {
        file: 'rita-ein-neuer-anfang',
        duration: '1:24',
        de: 'Ein neuer Anfang',
        uk: 'Новий початок',
      },
    ],
    id: 'writing-workshop',
    type: 'activity',
    repeatEveryDays: 14,
    time: null,
    venue: null,
  },
  {
    date: '2026-11-25',
    de: {
      cardTitle: 'Zeit, uns kennenzulernen!',
      title: 'Zeit, uns kennenzulernen!',
      summary: 'Snacks, Austausch und erste Einblicke in unsere Pläne.',
      description:
        'Unsere Peer-Mentor*innen laden junge Ukrainer*innen zu einem Treffen ein: Wir erzählen, was wir schon erlebt haben und was wir uns ausgedacht haben. Auf euch warten leckere Snacks, Getränke und viel Raum für Austausch.',
      meta: [
        ['Uhrzeit', '18–20 Uhr'],
        ['Ort', 'Smart City Lab, Magazingasse 3, 04109 Leipzig (4. OG)'],
      ],
    },
    uk: {
      cardTitle: 'Час познайомитися!',
      title: 'Час познайомитися!',
      summary: 'Знайомство, спілкування та плани клубу.',
      description:
        'Наші peer-ментори та менторки запрошують молодих українців і українок на зустріч: поділимося планами та розкажемо, що вже встигли зробити. На вас чекають смачні снеки, напої та багато простору для спілкування.',
      meta: [
        ['Час', '18:00–20:00'],
        ['Місце', 'Smart City Lab, Magazingasse 3, 04109 Лейпциг (4-й поверх)'],
      ],
    },
    videos: [
      {
        file: 'promo-club-nova-literra',
        duration: '0:39',
        portrait: true,
        de: 'Promo — Club Nova LiTerra',
        uk: 'Промо клубу Nova LiTerra',
      },
      {
        file: 'short-promo-nova-literra',
        duration: '0:11',
        portrait: true,
        de: 'Kurzvideo zum Treffen',
        uk: 'Коротке відео про зустріч',
      },
    ],
    id: 'club-meeting',
    type: 'activity',
    time: '18:00–20:00',
    venue: {
      de: 'Smart City Lab, Leipzig',
      uk: 'Smart City Lab, Лейпциг',
    },
  },
]

export const announcements = [
  {
    contact: {
      href: '#kontakt',
      de: 'Mitmachen',
      uk: 'Долучитися',
    },
    de: {
      cardTitle: 'Peer-Mentor*innen gesucht',
      title: 'Wir suchen Peer-Mentor*innen!',
      summary: 'Gestalte den Club mit und bring deine Ideen ein.',
      description:
        'Mach mit bei unserem Peer-to-Peer-Projekt Club ‚Nova LiTerra‘! Das Projekt richtet sich an junge Geflüchtete aus der Ukraine und ihre Freund*innen. Wir suchen junge, aktive Menschen, die es als Peer-Mentor*innen mitgestalten.',
      meta: [
        [
          'Formate',
          'Themen-Workshops, Austauschplattformen, Exkursionen, Praktika und Werkstätten',
        ],
        ['Kontakt', 'nikolenko@verband-binationaler.de'],
      ],
    },
    uk: {
      cardTitle: 'Шукаємо peer-менторів',
      title: 'Шукаємо peer-менторів та менторок!',
      summary: 'Долучайся до проєкту та втілюй власні ідеї.',
      description:
        'Запрошуємо вас долучитися до нашого peer-to-peer-проєкту Club ‚Nova LiTerra‘ в ролі peer-менторів та менторок! Проєкт створено для молодих біженців з України та їхніх друзів. Ми шукаємо молодих, активних людей.',
      meta: [
        ['Формати', 'Тематичні воркшопи, форуми, екскурсії, стажування та майстерні'],
        ['Контакт', 'nikolenko@verband-binationaler.de'],
      ],
    },
    videos: [
      {
        file: 'peer-mentoren-gesucht',
        duration: '1:10',
        portrait: true,
        de: 'Peer-Mentor*innen gesucht',
        uk: 'Шукаємо peer-менторів',
      },
    ],
    id: 'peer-mentors',
  },
]
