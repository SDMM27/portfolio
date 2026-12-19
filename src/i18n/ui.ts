export const languages = ['fr', 'en', 'ru', 'it'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'fr';

export function isLang(value: string | undefined): value is Lang {
  return (languages as readonly string[]).includes(value ?? '');
}

/** Nom de chaque langue dans cette langue (sélecteur de langue). */
export const languageNames: Record<Lang, string> = { fr: 'Français', en: 'English', ru: 'Русский', it: 'Italiano' };

/** Locale Open Graph de chaque langue. */
export const ogLocales: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US', ru: 'ru_RU', it: 'it_IT' };

/** Segment d'URL de la section projets, propre à chaque langue. */
export const segments = { projects: { fr: 'projets', en: 'projects', ru: 'proekty', it: 'progetti' } } as const;

const fr = {
  siteTitle: 'Sacha Don — Développeur IA & full-stack',
  siteDescription:
    'Portfolio de Sacha Don, développeur IA et full-stack : GeoGame, MMA Universe, DailyLingua et projets en cours (ArtUniverse, TennisTrackin, Dr Vocal).',
  skip: 'Aller au contenu',
  nav: { projects: 'Projets', stack: 'Stack', path: 'Parcours', contact: 'Contact' },
  menu: 'Menu',
  primaryNav: 'Navigation principale',
  langSwitch: 'Changer de langue',
  themeToggle: 'Basculer entre thème clair et sombre',
  palette: {
    open: 'Ouvrir la palette de commandes',
    label: 'Palette de commandes',
    placeholder: 'Rechercher une page, un projet, une action…',
    empty: 'Aucun résultat',
    hint: '↑↓ naviguer · ↵ ouvrir · Échap fermer',
    close: 'Fermer',
    groups: { go: 'Aller à', projects: 'Projets', actions: 'Actions' },
    switchLang: 'Langue',
    toggleTheme: 'Changer de thème',
    openGithub: 'Ouvrir GitHub'
  },
  hero: {
    pitch: 'Développeur IA & full-stack — je construis des produits complets, du modèle de données à l’app mobile.',
    ctaProjects: 'Voir les projets',
    ctaGithub: 'GitHub'
  },
  sections: {
    featured: 'Projets phares',
    featuredLead: 'Trois produits en ligne, trois chantiers en cours. Chaque carte mène à une étude de cas.',
    others: 'Autres projets',
    stack: 'Stack',
    stackLead: 'Ce que j’utilise vraiment, regroupé par terrain de jeu.',
    path: 'Parcours',
    contact: 'Contact'
  },
  stackGroups: { ml: 'IA / ML', web: 'Web', mobile: 'Mobile', data: 'Data / Infra' },
  path: {
    lead: 'Trois ans de développement Salesforce et full stack, puis une spécialisation en IA : je me forme au métier de développeur IA en parallèle de projets personnels que je mène jusqu’en production.',
    current: 'en cours',
    training: {
      dates: 'juil. 2026 – mars 2027',
      role: 'Développeur en intelligence artificielle',
      org: 'M2i · titre RNCP niv. 6 · 810 h',
      text: 'La formation couvre la donnée, le machine learning, le deep learning, les LLM et le MLOps.',
      note: 'Projet fil rouge : NutriScope, réalisé en binôme avec Clément Welsch.',
      internship: 'Stage recherché : 18 janv. – 26 févr. 2027 · ouvert à un CDD ou CDI ensuite'
    },
    modulesTitle: 'Modules',
    modules: [
      'Nettoyage de données',
      'Analyse exploratoire (EDA)',
      'Clustering',
      'Méthodes d’ensemble',
      'Séries temporelles',
      'Deep learning, des CNN à YOLO',
      'LLM et garde-fous',
      'Pipelines Airflow / DuckDB',
      'Docker',
      'MLOps'
    ],
    jobs: [
      {
        dates: 'sept. 2023 – sept. 2025',
        place: 'Lille',
        role: 'Développeur Full Stack et Salesforce',
        org: 'Tech-Talents',
        results: [
          { client: 'Accor / Adidas Arena', text: 'reprise de près d’1 million de fiches clients B2C dans un POC', tags: 'Python · pandas · CSV → Salesforce' },
          { client: 'RC Toulon', text: 'synchronisation comptable Cegid → Salesforce automatisée', tags: 'Python' },
          { client: 'Accor / Adidas Arena', text: 'réservation de loges B2B, synchro Salesforce, billets via l’API Ticketmaster', tags: 'Next.js · SOAP · Node.js · S3' }
        ]
      },
      {
        dates: 'avr. 2022 – août 2023',
        place: 'Lille',
        role: 'Développeur Salesforce',
        org: 'Glaz Tech+Fi',
        results: [
          { client: '', text: 'Outil d’aide au conseil pour gestionnaires de patrimoine : vérifie la faisabilité d’un crédit et propose des produits bancaires adaptés', tags: 'Salesforce · Apex · LWC' }
        ]
      }
    ],
    educationDates: '2020 – 2023',
    educationTitle: 'Formation initiale',
    education: ['Licence pro Développement d’applications Web et Mobile · UPHF · 2022-23', 'DUT Informatique · IUT A Lille · 2020-22'],
    languagesTitle: 'Langues',
    languages: [
      { name: 'Français', level: 'langue maternelle' },
      { name: 'Anglais', level: 'C1' },
      { name: 'Russe', level: 'B2+' },
      { name: 'Italien', level: 'B1' }
    ],
    interestsTitle: 'Hors écran',
    interests: 'Basket, tennis, MMA, grappling, échecs, et Dostoïevski en VO. Plusieurs de mes projets sont nés de ces passions : MMAUniverse, TennisTrackin, DailyLingua.'
  },
  contact: {
    lead: 'Un projet, une question, une mission ? Pour l’instant, le plus simple est GitHub.',
    github: 'Profil GitHub',
    linkedin: 'LinkedIn',
    email: 'E-mail',
    todo: 'à venir'
  },
  footer: { built: 'Fait avec Astro et Tailwind. Essayez Ctrl/Cmd + K.', top: 'Haut de page' },
  project: {
    live: 'En ligne',
    wip: 'En développement',
    done: 'Terminé',
    try: 'Essayer',
    repo: 'Code source',
    readCase: 'Étude de cas',
    notTestable: 'Pas encore testable — objectif :',
    goal: 'Objectif',
    stage: 'Où en est le projet',
    next: 'Prochaines étapes',
    notTestableTitle: 'Pas encore testable',
    back: 'Tous les projets',
    prev: 'Projet précédent',
    following: 'Projet suivant',
    stack: 'Stack',
    highlights: 'Chiffres et faits marquants',
    privateRepo: 'Dépôt privé',
    accountNote: 'La démo demande de créer un compte.',
    caseTitle: 'Étude de cas',
    view: 'Voir'
  },
  notFound: { title: 'Page introuvable', text: 'Cette page n’existe pas (ou plus).', home: 'Retour à l’accueil' },
  clientSep: ' : '
};

const en: typeof fr = {
  siteTitle: 'Sacha Don — AI & full-stack developer',
  siteDescription:
    'Portfolio of Sacha Don, AI and full-stack developer: GeoGame, MMA Universe, DailyLingua and works in progress (ArtUniverse, TennisTrackin, Dr Vocal).',
  skip: 'Skip to content',
  nav: { projects: 'Projects', stack: 'Stack', path: 'Background', contact: 'Contact' },
  menu: 'Menu',
  primaryNav: 'Main navigation',
  langSwitch: 'Change language',
  themeToggle: 'Toggle between light and dark theme',
  palette: {
    open: 'Open the command palette',
    label: 'Command palette',
    placeholder: 'Search a page, a project, an action…',
    empty: 'No results',
    hint: '↑↓ navigate · ↵ open · Esc close',
    close: 'Close',
    groups: { go: 'Go to', projects: 'Projects', actions: 'Actions' },
    switchLang: 'Language',
    toggleTheme: 'Toggle theme',
    openGithub: 'Open GitHub'
  },
  hero: {
    pitch: 'AI & full-stack developer — I build complete products, from the data model to the mobile app.',
    ctaProjects: 'See the projects',
    ctaGithub: 'GitHub'
  },
  sections: {
    featured: 'Featured projects',
    featuredLead: 'Three products online, three works in progress. Each card leads to a case study.',
    others: 'Other projects',
    stack: 'Stack',
    stackLead: 'What I actually use, grouped by playground.',
    path: 'Background',
    contact: 'Contact'
  },
  stackGroups: { ml: 'AI / ML', web: 'Web', mobile: 'Mobile', data: 'Data / Infra' },
  path: {
    lead: 'Three years of Salesforce and full-stack development, now specialising in AI: I am training as an AI developer alongside personal projects that I take all the way to production.',
    current: 'ongoing',
    training: {
      dates: 'Jul 2026 – Mar 2027',
      role: 'AI Developer',
      org: 'M2i · French RNCP level 6 qualification · 810 h',
      text: 'The program covers data, machine learning, deep learning, LLMs and MLOps.',
      note: 'Capstone project: NutriScope, built as a pair with Clément Welsch.',
      internship: 'Looking for an internship: Jan 18 – Feb 26, 2027 · open to a fixed-term or permanent role afterwards'
    },
    modulesTitle: 'Modules',
    modules: [
      'Data cleaning',
      'Exploratory data analysis (EDA)',
      'Clustering',
      'Ensemble methods',
      'Time series',
      'Deep learning, from CNNs to YOLO',
      'LLMs and guardrails',
      'Airflow / DuckDB pipelines',
      'Docker',
      'MLOps'
    ],
    jobs: [
      {
        dates: 'Sep 2023 – Sep 2025',
        place: 'Lille',
        role: 'Full-Stack and Salesforce Developer',
        org: 'Tech-Talents',
        results: [
          { client: 'Accor / Adidas Arena', text: 'migrated nearly 1 million B2C customer records in a POC', tags: 'Python · pandas · CSV → Salesforce' },
          { client: 'RC Toulon', text: 'automated accounting sync from Cegid to Salesforce', tags: 'Python' },
          { client: 'Accor / Adidas Arena', text: 'B2B box booking, Salesforce sync, tickets via the Ticketmaster API', tags: 'Next.js · SOAP · Node.js · S3' }
        ]
      },
      {
        dates: 'Apr 2022 – Aug 2023',
        place: 'Lille',
        role: 'Salesforce Developer',
        org: 'Glaz Tech+Fi',
        results: [
          { client: '', text: 'Advisory tool for wealth managers: checks loan feasibility and suggests suitable banking products', tags: 'Salesforce · Apex · LWC' }
        ]
      }
    ],
    educationDates: '2020 – 2023',
    educationTitle: 'Earlier education',
    education: ['Professional bachelor’s in web and mobile app development · UPHF · 2022-23', 'Two-year computer science degree (DUT) · IUT A Lille · 2020-22'],
    languagesTitle: 'Languages',
    languages: [
      { name: 'French', level: 'native' },
      { name: 'English', level: 'C1' },
      { name: 'Russian', level: 'B2+' },
      { name: 'Italian', level: 'B1' }
    ],
    interestsTitle: 'Off screen',
    interests: 'Basketball, tennis, MMA, grappling, chess, and Dostoevsky in the original Russian. Several of my projects grew out of these: MMAUniverse, TennisTrackin, DailyLingua.'
  },
  contact: {
    lead: 'A project, a question, a job? For now the easiest way is GitHub.',
    github: 'GitHub profile',
    linkedin: 'LinkedIn',
    email: 'Email',
    todo: 'coming soon'
  },
  footer: { built: 'Built with Astro and Tailwind. Try Ctrl/Cmd + K.', top: 'Back to top' },
  project: {
    live: 'Live',
    wip: 'In development',
    done: 'Completed',
    try: 'Try it',
    repo: 'Source code',
    readCase: 'Case study',
    notTestable: 'Not testable yet — goal:',
    goal: 'Goal',
    stage: 'Where the project stands',
    next: 'Next steps',
    notTestableTitle: 'Not testable yet',
    back: 'All projects',
    prev: 'Previous project',
    following: 'Next project',
    stack: 'Stack',
    highlights: 'Numbers and key facts',
    privateRepo: 'Private repository',
    accountNote: 'The demo requires creating an account.',
    caseTitle: 'Case study',
    view: 'View'
  },
  notFound: { title: 'Page not found', text: 'This page does not exist (or no longer does).', home: 'Back to home' },
  clientSep: ': '
};

const ru: typeof fr = {
  siteTitle: 'Sacha Don — разработчик ИИ и full-stack',
  siteDescription:
    'Портфолио Sacha Don, разработчика ИИ и full-stack: GeoGame, MMA Universe, DailyLingua и проекты в работе (ArtUniverse, TennisTrackin, Dr Vocal).',
  skip: 'Перейти к содержанию',
  nav: { projects: 'Проекты', stack: 'Стек', path: 'Опыт', contact: 'Контакты' },
  menu: 'Меню',
  primaryNav: 'Основная навигация',
  langSwitch: 'Сменить язык',
  themeToggle: 'Переключить светлую и тёмную тему',
  palette: {
    open: 'Открыть палитру команд',
    label: 'Палитра команд',
    placeholder: 'Найти страницу, проект, действие…',
    empty: 'Ничего не найдено',
    hint: '↑↓ навигация · ↵ открыть · Esc закрыть',
    close: 'Закрыть',
    groups: { go: 'Перейти', projects: 'Проекты', actions: 'Действия' },
    switchLang: 'Язык',
    toggleTheme: 'Сменить тему',
    openGithub: 'Открыть GitHub'
  },
  hero: {
    pitch: 'Разработчик ИИ и full-stack — создаю продукты целиком, от модели данных до мобильного приложения.',
    ctaProjects: 'Смотреть проекты',
    ctaGithub: 'GitHub'
  },
  sections: {
    featured: 'Главные проекты',
    featuredLead: 'Три продукта уже онлайн, три в работе. Каждая карточка ведёт к подробному разбору.',
    others: 'Другие проекты',
    stack: 'Стек',
    stackLead: 'То, чем я действительно пользуюсь, по областям.',
    path: 'Опыт',
    contact: 'Контакты'
  },
  stackGroups: { ml: 'ИИ / ML', web: 'Веб', mobile: 'Мобильная разработка', data: 'Данные / Инфраструктура' },
  path: {
    lead: 'Три года разработки на Salesforce и full-stack, затем специализация в ИИ: я учусь на разработчика ИИ и параллельно довожу личные проекты до продакшена.',
    current: 'сейчас',
    training: {
      dates: 'июль 2026 – март 2027',
      role: 'Разработчик в области искусственного интеллекта',
      org: 'M2i · французская квалификация RNCP, уровень 6 · 810 ч',
      text: 'Программа охватывает работу с данными, машинное обучение, глубокое обучение, LLM и MLOps.',
      note: 'Сквозной учебный проект: NutriScope, в паре с Clément Welsch.',
      internship: 'Ищу стажировку: 18 янв. – 26 февр. 2027 · затем открыт к срочному или бессрочному контракту'
    },
    modulesTitle: 'Модули',
    modules: [
      'Очистка данных',
      'Разведочный анализ (EDA)',
      'Кластеризация',
      'Ансамблевые методы',
      'Временные ряды',
      'Глубокое обучение: от CNN до YOLO',
      'LLM и защитные механизмы',
      'Пайплайны Airflow / DuckDB',
      'Docker',
      'MLOps'
    ],
    jobs: [
      {
        dates: 'сент. 2023 – сент. 2025',
        place: 'Лилль',
        role: 'Full-stack и Salesforce-разработчик',
        org: 'Tech-Talents',
        results: [
          { client: 'Accor / Adidas Arena', text: 'перенос почти 1 млн карточек B2C-клиентов в рамках POC', tags: 'Python · pandas · CSV → Salesforce' },
          { client: 'RC Toulon', text: 'автоматическая синхронизация бухгалтерии Cegid → Salesforce', tags: 'Python' },
          { client: 'Accor / Adidas Arena', text: 'бронирование VIP-лож для B2B, синхронизация с Salesforce, билеты через API Ticketmaster', tags: 'Next.js · SOAP · Node.js · S3' }
        ]
      },
      {
        dates: 'апр. 2022 – авг. 2023',
        place: 'Лилль',
        role: 'Salesforce-разработчик',
        org: 'Glaz Tech+Fi',
        results: [
          { client: '', text: 'Инструмент для консультантов по управлению капиталом: проверяет, возможен ли кредит, и подбирает подходящие банковские продукты', tags: 'Salesforce · Apex · LWC' }
        ]
      }
    ],
    educationDates: '2020 – 2023',
    educationTitle: 'Базовое образование',
    education: ['Профессиональный бакалавриат по разработке веб- и мобильных приложений · UPHF · 2022-23', 'Двухлетний технический диплом по информатике (DUT) · IUT A Lille · 2020-22'],
    languagesTitle: 'Языки',
    languages: [
      { name: 'Французский', level: 'родной' },
      { name: 'Английский', level: 'C1' },
      { name: 'Русский', level: 'B2+' },
      { name: 'Итальянский', level: 'B1' }
    ],
    interestsTitle: 'Вне экрана',
    interests: 'Баскетбол, теннис, MMA, грэпплинг, шахматы и Достоевский в оригинале. Несколько моих проектов выросли из этих увлечений: MMAUniverse, TennisTrackin, DailyLingua.'
  },
  contact: {
    lead: 'Проект, вопрос, предложение о работе? Пока что проще всего через GitHub.',
    github: 'Профиль GitHub',
    linkedin: 'LinkedIn',
    email: 'E-mail',
    todo: 'скоро'
  },
  footer: { built: 'Сделано на Astro и Tailwind. Попробуйте Ctrl/Cmd + K.', top: 'Наверх' },
  project: {
    live: 'Онлайн',
    wip: 'В разработке',
    done: 'Завершён',
    try: 'Попробовать',
    repo: 'Исходный код',
    readCase: 'Разбор проекта',
    notTestable: 'Пока нельзя попробовать — цель:',
    goal: 'Цель',
    stage: 'На каком этапе проект',
    next: 'Следующие шаги',
    notTestableTitle: 'Пока нельзя попробовать',
    back: 'Все проекты',
    prev: 'Предыдущий проект',
    following: 'Следующий проект',
    stack: 'Стек',
    highlights: 'Цифры и ключевые факты',
    privateRepo: 'Закрытый репозиторий',
    accountNote: 'Для демо нужно создать аккаунт.',
    caseTitle: 'Разбор проекта',
    view: 'Открыть'
  },
  notFound: { title: 'Страница не найдена', text: 'Такой страницы нет (или уже нет).', home: 'На главную' },
  clientSep: ': '
};

const it: typeof fr = {
  siteTitle: 'Sacha Don — Sviluppatore IA e full-stack',
  siteDescription:
    'Portfolio di Sacha Don, sviluppatore IA e full-stack: GeoGame, MMA Universe, DailyLingua e progetti in corso (ArtUniverse, TennisTrackin, Dr Vocal).',
  skip: 'Vai al contenuto',
  nav: { projects: 'Progetti', stack: 'Stack', path: 'Percorso', contact: 'Contatti' },
  menu: 'Menu',
  primaryNav: 'Navigazione principale',
  langSwitch: 'Cambia lingua',
  themeToggle: 'Passa dal tema chiaro a quello scuro',
  palette: {
    open: 'Apri la palette dei comandi',
    label: 'Palette dei comandi',
    placeholder: 'Cerca una pagina, un progetto, un’azione…',
    empty: 'Nessun risultato',
    hint: '↑↓ naviga · ↵ apri · Esc chiudi',
    close: 'Chiudi',
    groups: { go: 'Vai a', projects: 'Progetti', actions: 'Azioni' },
    switchLang: 'Lingua',
    toggleTheme: 'Cambia tema',
    openGithub: 'Apri GitHub'
  },
  hero: {
    pitch: 'Sviluppatore IA e full-stack — costruisco prodotti completi, dal modello dei dati all’app mobile.',
    ctaProjects: 'Guarda i progetti',
    ctaGithub: 'GitHub'
  },
  sections: {
    featured: 'Progetti principali',
    featuredLead: 'Tre prodotti online, tre cantieri aperti. Ogni scheda porta a un caso di studio.',
    others: 'Altri progetti',
    stack: 'Stack',
    stackLead: 'Quello che uso davvero, raggruppato per ambito.',
    path: 'Percorso',
    contact: 'Contatti'
  },
  stackGroups: { ml: 'IA / ML', web: 'Web', mobile: 'Mobile', data: 'Dati / Infrastruttura' },
  path: {
    lead: 'Tre anni di sviluppo Salesforce e full-stack, poi una specializzazione in IA: mi sto formando come sviluppatore IA e, in parallelo, porto i miei progetti personali fino alla produzione.',
    current: 'in corso',
    training: {
      dates: 'lug 2026 – mar 2027',
      role: 'Sviluppatore di intelligenza artificiale',
      org: 'M2i · titolo francese RNCP livello 6 · 810 h',
      text: 'Il corso copre dati, machine learning, deep learning, LLM e MLOps.',
      note: 'Progetto conduttore: NutriScope, realizzato in coppia con Clément Welsch.',
      internship: 'Cerco uno stage: 18 gen – 26 feb 2027 · poi disponibile per un contratto a tempo determinato o indeterminato'
    },
    modulesTitle: 'Moduli',
    modules: [
      'Pulizia dei dati',
      'Analisi esplorativa (EDA)',
      'Clustering',
      'Metodi ensemble',
      'Serie temporali',
      'Deep learning, dalle CNN a YOLO',
      'LLM e guardrail',
      'Pipeline Airflow / DuckDB',
      'Docker',
      'MLOps'
    ],
    jobs: [
      {
        dates: 'set 2023 – set 2025',
        place: 'Lilla',
        role: 'Sviluppatore Full-Stack e Salesforce',
        org: 'Tech-Talents',
        results: [
          { client: 'Accor / Adidas Arena', text: 'migrazione di quasi 1 milione di schede clienti B2C in un POC', tags: 'Python · pandas · CSV → Salesforce' },
          { client: 'RC Toulon', text: 'sincronizzazione contabile Cegid → Salesforce automatizzata', tags: 'Python' },
          { client: 'Accor / Adidas Arena', text: 'prenotazione di palchi B2B, sincronizzazione Salesforce, biglietti tramite l’API Ticketmaster', tags: 'Next.js · SOAP · Node.js · S3' }
        ]
      },
      {
        dates: 'apr 2022 – ago 2023',
        place: 'Lilla',
        role: 'Sviluppatore Salesforce',
        org: 'Glaz Tech+Fi',
        results: [
          { client: '', text: 'Strumento di supporto alla consulenza per gestori patrimoniali: verifica la fattibilità di un prestito e propone prodotti bancari adatti', tags: 'Salesforce · Apex · LWC' }
        ]
      }
    ],
    educationDates: '2020 – 2023',
    educationTitle: 'Formazione iniziale',
    education: ['Laurea professionalizzante in sviluppo di applicazioni web e mobile · UPHF · 2022-23', 'Diploma universitario biennale in informatica (DUT) · IUT A Lille · 2020-22'],
    languagesTitle: 'Lingue',
    languages: [
      { name: 'Francese', level: 'madrelingua' },
      { name: 'Inglese', level: 'C1' },
      { name: 'Russo', level: 'B2+' },
      { name: 'Italiano', level: 'B1' }
    ],
    interestsTitle: 'Lontano dallo schermo',
    interests: 'Basket, tennis, MMA, grappling, scacchi e Dostoevskij in lingua originale. Diversi miei progetti sono nati da queste passioni: MMAUniverse, TennisTrackin, DailyLingua.'
  },
  contact: {
    lead: 'Un progetto, una domanda, un incarico? Per ora la via più semplice è GitHub.',
    github: 'Profilo GitHub',
    linkedin: 'LinkedIn',
    email: 'E-mail',
    todo: 'in arrivo'
  },
  footer: { built: 'Realizzato con Astro e Tailwind. Prova Ctrl/Cmd + K.', top: 'Torna su' },
  project: {
    live: 'Online',
    wip: 'In sviluppo',
    done: 'Concluso',
    try: 'Provalo',
    repo: 'Codice sorgente',
    readCase: 'Caso di studio',
    notTestable: 'Non ancora testabile — obiettivo:',
    goal: 'Obiettivo',
    stage: 'A che punto è il progetto',
    next: 'Prossimi passi',
    notTestableTitle: 'Non ancora testabile',
    back: 'Tutti i progetti',
    prev: 'Progetto precedente',
    following: 'Progetto successivo',
    stack: 'Stack',
    highlights: 'Numeri e fatti salienti',
    privateRepo: 'Repository privato',
    accountNote: 'La demo richiede la creazione di un account.',
    caseTitle: 'Caso di studio',
    view: 'Vedi'
  },
  notFound: { title: 'Pagina non trovata', text: 'Questa pagina non esiste (o non esiste più).', home: 'Torna alla home' },
  clientSep: ': '
};


export const ui = { fr, en, ru, it } as const;

export function useUi(lang: Lang) {
  return ui[lang];
}

export const homeUrl = (lang: Lang, hash = '') => `/${lang}/${hash}`;
export const projectUrl = (lang: Lang, slug: string) => `/${lang}/${segments.projects[lang]}/${slug}`;

export const stackData: Record<'ml' | 'web' | 'mobile' | 'data', string[]> = {
  ml: ['Python', 'PyTorch', 'scikit-learn', 'YOLO (Ultralytics)', 'CLIP', 'faster-whisper', 'LLM (API Claude)', 'Glicko'],
  web: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'Astro', 'Vercel Functions', 'Playwright', 'Vitest'],
  mobile: ['Expo', 'React Native', 'Expo Router', 'PWA'],
  data: ['PostgreSQL', 'pgvector', 'Supabase', 'Firebase / Firestore', 'DuckDB', 'Parquet', 'Airflow', 'Docker', 'GitHub Actions']
};
