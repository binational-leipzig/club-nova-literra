// Edit events and announcements here. Dates use YYYY-MM-DD.
// Event type: activity (workshops/classes) or planning (other events).
// repeatEveryDays expands a series until endDate; tentative applies to every date.
// For events on request, set date: null and time: null, without repeatEveryDays or endDate.
// Set timeOnRequest: true to display a localized time-on-request label instead of a fixed time.
// schedule labels recurring meetings in the upcoming list; showInHero: false hides routine meetings on the home page.
// Announcements have no calendar date and are shown separately.
// cover uses a poster from public/media/aktuelles without adding a video.
// photos lists WebP filenames (without extension) from public/media/events/<event id>/.
export const events = [
  {
    id: 'vbl-video-workshop',
    date: '2027-01-07',
    type: 'activity',
    time: null,
    timeOnRequest: true,
    venue: {
      de: 'Ort auf Anfrage',
      uk: 'Місце — за запитом',
    },
    de: {
      cardTitle: 'Workshop VBL: Videoaufnahme und Editing',
      title: 'Workshop VBL: Videoaufnahme und Editing',
      summary:
        'Erzähle deine Geschichte mit Video, Ton und visuellem Storytelling! Ein kreativer Workshop mit Chandler zu Videoaufnahme, Schnitt und Audio.',
      description: [
        'Chandler lädt euch zu einem Workshop ein, um zu lernen und auszuprobieren, eure Geschichte mit Hilfe von Kameraaufnahmen und visuellem Storytelling zu erzählen.',
        '',
        'Angebot:',
        '• Tipps und Tricks zu Audio, Storytelling und Filmmaking.',
        '• Überlegung und Erarbeitung: Wie kann ich meine Geschichte authentisch erzählen?',
        '• Welche Gefühle möchte ich mit der Welt teilen?',
        '• Einführung in Schnittprogramme und Apps sowie Arbeit mit Soundeffekten (SFX) und Audio.',
      ].join('\n'),
      meta: [
        ['Dozent', 'Chandler'],
        ['Teilnahme', 'Für alle'],
        ['Ort', 'Auf Anfrage'],
        ['Anmeldung und weitere Informationen', 'nikolenko@verband-binationaler.de'],
      ],
    },
    uk: {
      cardTitle: 'Майстер-клас VBL: відеозйомка та монтаж',
      title: 'Майстер-клас VBL: відеозйомка та монтаж',
      summary:
        'Розкажи свою історію за допомогою відео, звуку та візуального сторітелінгу! Творчий майстер-клас із Чендлером: відеозйомка, монтаж і робота зі звуком.',
      description: [
        'Чендлер запрошує на творчий майстер-клас, присвячений створенню відео та візуальному сторітелінгу. Учасники зможуть навчитися розповідати особисті історії мовою відео, експериментувати зі зйомкою, звуком, візуальними образами та монтажем.',
        '',
        'Що буде на майстер-класі?',
        '• Основи відеозйомки, роботи зі звуком і сторітелінгу.',
        '• Як щиро й автентично розповісти власну історію.',
        '• Пошук почуттів, думок і досвіду, якими хочеться поділитися зі світом.',
        '• Знайомство з програмами та застосунками для відеомонтажу, робота зі звуковими ефектами (SFX) та аудіо.',
      ].join('\n'),
      meta: [
        ['Викладач', 'Чендлер'],
        ['Участь', 'Для всіх'],
        ['Місце', 'За запитом'],
        ['Реєстрація та додаткова інформація', 'nikolenko@verband-binationaler.de'],
      ],
    },
    videos: [],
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
        ['Dozentin', 'Margaryta Surzhenko'],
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
        ['Викладачка', 'Маргарита Сурженко'],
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
    id: 'thursday-club',
    schedule: { de: 'Donnerstags', uk: 'Щочетверга' },
    showInHero: false,
    date: '2027-01-14',
    endDate: '2027-12-31',
    type: 'planning',
    repeatEveryDays: 14,
    time: null,
    timeOnRequest: true,
    venue: {
      de: 'Ort auf Anfrage',
      uk: 'Місце — за запитом',
    },
    de: {
      cardTitle: 'Clubtreffen am Donnerstag',
      title: 'Clubtreffen: Gemeinsam planen',
      summary: 'Wir tauschen uns aus, sammeln Ideen und gestalten die nächsten Clubveranstaltungen.',
      description:
        'Wir treffen uns zum Austausch, sammeln Ideen und planen gemeinsam die nächsten Clubveranstaltungen. Komm dazu, auch wenn du zum ersten Mal dabei bist.',
      meta: [
        ['Rhythmus', 'Donnerstags, wenn kein Workshop stattfindet'],
        ['Uhrzeit', 'Auf Anfrage'],
        ['Ort', 'Auf Anfrage'],
      ],
    },
    uk: {
      cardTitle: 'Зустріч клубу',
      title: 'Зустріч клубу: плануємо разом',
      summary: 'Спілкуємося, ділимося ідеями та разом готуємо наступні події клубу.',
      description:
        'Зустрічаємося, щоб поспілкуватися, обговорити ідеї та разом спланувати майбутні події клубу. Долучайся, навіть якщо ти вперше.',
      meta: [
        ['Розклад', 'Щочетверга, коли немає воркшопів і майстерень'],
        ['Час', 'За запитом'],
        ['Місце', 'За запитом'],
      ],
    },
    videos: [],
  },
  {
    id: 'club-planning-december-2026',
    date: '2026-12-03',
    type: 'planning',
    cover: {
      file: 'club-planning-december-2026',
      portrait: true,
    },
    photos: ['01', '02', '03', '04', '05', '06'],
    time: null,
    venue: null,
    de: {
      cardTitle: 'Die nächsten Clubveranstaltungen planen',
      title: 'Clubtreffen: Gemeinsam die nächsten Veranstaltungen planen',
      summary:
        'Wir haben uns besser kennengelernt, Ideen gesammelt und die nächsten Veranstaltungen des Clubs geplant.',
      description: [
        'Am 3. Dezember haben wir uns in Leipzig vor Ort getroffen. Eine neue Teilnehmerin war dabei, wir haben mehr über die Interessen der anderen erfahren und gemeinsam die neue Gestaltung unserer Website besprochen, die ein Teilnehmer, Mischa, entwickelt hat.',
        '',
        'Im Mittelpunkt stand die Planung künftiger Veranstaltungen in vier Bereichen:',
        '1. Politisch-historische Bildung: Workshops, Exkursionen und gesellschaftliche Projekte.',
        '2. Werkstätten: Ideen, Vorschläge und Wünsche für Gruppen mit unterschiedlichen Schwerpunkten.',
        '3. „Raus unter Leute“ — gemeinsam und individuell: Treffen in den Winterferien, Veranstaltungen für ein größeres Publikum sowie Möglichkeiten zum Lernen, für Freizeit, praktische Erfahrungen und persönliche Unterstützung.',
        '4. „Hier ist was los“: unser Club vor Ort, jeden Donnerstag.',
        '',
        'Danke an alle, die dabei waren und ihre Ideen eingebracht haben!',
      ].join('\n'),
      meta: [
        ['Format', 'Gemeinsame Planung der nächsten Clubveranstaltungen'],
      ],
    },
    uk: {
      cardTitle: 'Плануємо майбутні події клубу',
      title: 'Зустріч клубу: плануємо майбутні події',
      summary:
        'Ближче познайомилися, зібрали ідеї та разом спланували майбутні події клубу.',
      description: [
        '3 грудня ми зустрілися офлайн у Лейпцигу. До нас приєдналася нова учасниця, ми встигли більше дізнатися про інтереси одне одного, а також разом обговорили нове оформлення нашого сайту, яке розробив один із учасників — Міша.',
        '',
        'Головною темою зустрічі стало планування майбутніх подій за чотирма напрямами:',
        '1. Політично-історична освіта: воркшопи, екскурсії та суспільні проєкти.',
        '2. Майстерні: ідеї, пропозиції та побажання щодо гуртків різних напрямів.',
        '3. «Вихід у люди» — разом та особисто: зустрічі під час зимових канікул та заходи для ширшої аудиторії, можливості для навчання, дозвілля, практики та особистої підтримки.',
        '4. «Щось відбувається»: наш офлайн-клуб щочетверга.',
        '',
        'Дякуємо всім, хто долучився та поділився своїми ідеями!',
      ].join('\n'),
      meta: [
        ['Формат', 'Спільне планування майбутніх подій клубу'],
      ],
    },
    videos: [],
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
    photos: [
      '01',
      '02',
      '04',
      '05',
      '07',
      '10',
      '11',
      '13',
      '15',
      '16',
      '17',
      '18',
      '21',
      '26',
      '33',
      '35',
    ],
    type: 'planning',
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
