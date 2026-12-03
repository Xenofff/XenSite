export interface ProjectScreenshot {
  src: string;
  caption: {
    ru: string;
    en: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  shortDesc: {
    ru: string;
    en: string;
  };
  fullDesc: {
    ru: string;
    en: string;
  };
  features: {
    ru: string[];
    en: string[];
  };
  stack: string[];
  status: 'active' | 'wip';
  links: {
    github?: string;
    live?: string;
    rustore?: string;
  };
  screenshots?: ProjectScreenshot[];
}

export const projects: Project[] = [
  {
    slug: 'gidcam',
    title: 'GidCam',
    shortDesc: {
      ru: 'Агрегатор онлайн-камер со всего мира',
      en: 'Global live webcam aggregator',
    },
    fullDesc: {
      ru: 'Флагманский fullstack-проект — веб-агрегатор онлайн-камер со всего мира (gidcam.ru). Платформа объединяет прямые трансляции из разных стран и городов в едином быстром интерфейсе с фильтрацией по странам, городам, категориям и поиском. Реализован собственный плеер для HLS и других типов потоков, автоматическая генерация превью кадров на бэкенде, счётчик просмотров, блок похожих камер и раздел Live-карт. Для управления контентом создана защищённая админ-панель с JWT-авторизацией. Вся инфраструктура упакована в Docker-контейнеры (Node.js + Express + Better-SQLite3 и React + Vite) с проксированием через Nginx и сохранением базы данных и превью между пересборками.',
      en: 'Flagship fullstack project — a global live webcam aggregator (gidcam.ru). The platform brings together live streams from cities and countries worldwide in a fast, responsive UI with country/city filtering, search, and Live Maps. Features custom HLS and multi-source stream playback, automated backend frame preview generation, view counters, related cameras, and RU/EN localization. Includes a JWT-protected admin dashboard for content management. Fully containerized with Docker Compose (Node.js + Express + Better-SQLite3 backend, React + Vite frontend) behind Nginx with persistent volumes for the database and previews.',
    },
    features: {
      ru: [
        'Воспроизведение HLS и сторонних видеопотоков в реальном времени',
        'Фильтрация по странам, городам, рекомендациям и полнотекстовый поиск',
        'Автоматическая генерация и кеширование превью-кадров на сервере',
        'Раздел Live-карт, счётчик просмотров и подборка похожих камер',
        'Защищённая админ-панель с JWT-авторизацией для добавления и модерации камер',
        'Мультиязычный интерфейс (RU / EN) и тёмная/светлая тема',
        'Продакшн-деплой в Docker Compose + Nginx с persistent-хранилищем SQLite и превью',
      ],
      en: [
        'Real-time HLS and multi-source video stream playback',
        'Country, city, featured filters, and instant search',
        'Automated server-side frame preview generation and caching',
        'Interactive Live Maps, view counters, and related cameras',
        'JWT-authenticated admin panel for camera management and moderation',
        'Bilingual interface (RU / EN) and theme switching',
        'Production Docker Compose + Nginx setup with persistent SQLite and preview volumes',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Better-SQLite3', 'Docker', 'Nginx', 'JWT'],
    status: 'active',
    links: {
      live: 'https://gidcam.ru/',
    },
    screenshots: [
      {
        src: '/screenshots/gidcam/catalog.jpg',
        caption: {
          ru: 'Каталог камер с фильтрацией по странам, городам и поиском',
          en: 'Webcam catalog with country/city filters and search',
        },
      },
      {
        src: '/screenshots/gidcam/stream.jpg',
        caption: {
          ru: 'Страница онлайн-трансляции с описанием и похожими камерами',
          en: 'Live stream page with description and related cameras',
        },
      },
    ],
  },
  {
    slug: 'localsip',
    title: 'LocalSIP',
    shortDesc: {
      ru: 'Локальная SIP-телефония с Telegram',
      en: 'Local SIP telephony with Telegram',
    },
    fullDesc: {
      ru: 'Локальная система SIP-телефонии с интеграцией в Telegram: позволяет звонить через Telegram с маршрутизацией вызова на физический SIP-шлюз. Включает удобную веб-админку для создания абонентов и мониторинга состояния линии в реальном времени.',
      en: 'Local SIP telephony system integrated with Telegram: place calls via Telegram routed directly to a physical SIP gateway. Includes a web admin panel for managing subscribers and real-time call monitoring.',
    },
    features: {
      ru: [
        'Интеграция звонков из Telegram на физический SIP-шлюз',
        'Веб-админка для управления абонентами',
        'Мониторинг активных вызовов и статуса линий',
      ],
      en: [
        'Telegram-to-physical SIP gateway call routing',
        'Web admin panel for subscriber management',
        'Real-time call and line status monitoring',
      ],
    },
    stack: ['JavaScript', 'Node.js', 'SIP', 'Telegram API', 'Web UI'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/localsip',
    },
  },
  {
    slug: 'xenrgb',
    title: 'XenRGB',
    shortDesc: {
      ru: 'Легковесный контроллер RGB-подсветки Windows',
      en: 'Low-power Windows RGB controller',
    },
    fullDesc: {
      ru: 'Нативный контроллер RGB-подсветки нового поколения для Windows на .NET 9 и WinUI 3. Создан как быстрая и энергоэффективная альтернатива тяжелым вендорским утилитам: в простое потребляет всего 6–8 Вт и может привязываться к энергоэффективным ядрам (E-Cores), оставляя P-ядра полностью свободными для игр. Поддерживает интерактивный 2D-канвас для пространственной расстановки устройств, плагины Native JS, контроллеры WLED и OpenRGB, а также встроенный движок эффектов на Roslyn C#.',
      en: 'Next-generation native RGB lighting controller for Windows built on .NET 9 and WinUI 3. Engineered as a fast, low-power alternative to bloated vendor software: consumes just 6–8W at idle and can be pinned to Intel Efficiency Cores (E-Cores) to keep P-cores 100% free for gaming. Features an interactive 2D spatial desktop canvas, Native JS hardware plugins, WLED & OpenRGB support, smart display/inactivity automation, and a Roslyn C# custom effects engine.',
    },
    features: {
      ru: [
        'Нативный интерфейс на .NET 9 и WinUI 3 без Electron и фонового мусора',
        'Ультранизкое энергопотребление (6–8 Вт в простое) и привязка к E-Cores',
        'Интерактивный 2D-канвас для точного расположения клавиатуры и вентиляторов',
        'Поддержка Native JS плагинов, лент WLED и бэкенда OpenRGB',
        'Умная автоматизация: выключение при гашении экрана, таймаут неактивности и режим «Спокойной ночи»',
        'Встроенные эффекты (Cyberpunk Neon, Cotton Candy, Biohazard, Rainbow) и SDK на Roslyn C#',
      ],
      en: [
        'Native .NET 9 & WinUI 3 interface with zero Electron or vendor bloat',
        'Ultra-low idle power (6–8W) with optional Intel E-Cores pinning',
        'Interactive 2D spatial canvas for positioning keyboards, fans, and strips',
        'Native JS hardware plugins, WLED strips, and OpenRGB SDK backend',
        'Smart automation: display sleep detection, inactivity timeout, and Good Night mode',
        'Built-in effects (Cyberpunk Neon, Cotton Candy, Biohazard, Rainbow) & Roslyn C# SDK',
      ],
    },
    stack: ['C#', '.NET 9', 'WinUI 3', 'OpenRGB', 'WLED', 'JavaScript', 'Roslyn'],
    status: 'wip',
    links: {
      github: 'https://github.com/Xenofff/XenRGB',
    },
    screenshots: [
      {
        src: '/screenshots/xenrgb/dashboard.png',
        caption: {
          ru: 'Dashboard — интерактивный 2D-канвас расположения устройств',
          en: 'Dashboard — Interactive 2D Spatial Desktop Canvas',
        },
      },
      {
        src: '/screenshots/xenrgb/devices.png',
        caption: {
          ru: 'Devices — управление устройствами (Native JS, WLED, OpenRGB)',
          en: 'Devices — Native JS plugins, WLED, and OpenRGB management',
        },
      },
      {
        src: '/screenshots/xenrgb/effects.jpg',
        caption: {
          ru: 'Effects — библиотека эффектов и настройка цветовых палитр',
          en: 'Effects — Built-in effects library and color customization',
        },
      },
      {
        src: '/screenshots/xenrgb/automation.png',
        caption: {
          ru: 'Automation — автоматизация по состоянию экрана и режим Good Night',
          en: 'Automation — Display state detection and Good Night mode',
        },
      },
    ],
  },
  {
    slug: 'radioearth',
    title: 'RadioEarth',
    shortDesc: {
      ru: 'Мировое радио на 3D-глобусе',
      en: 'Live world radio on 3D globe',
    },
    fullDesc: {
      ru: 'Интерактивный 3D-глобус для прослушивания тысяч онлайн-радиостанций со всего мира в реальном времени (1400+ городов и 2800+ станций). Достаточно покрутить Землю и навести тактический прицел на светящуюся точку города — тюнер автоматически переключится на ближайшую станцию с эффектом аналогового радиошума при вращении. Глобус отображает реальную линию дня и ночи с золотистым закатом и ночными огнями городов. Проект доступен как веб-приложение и как нативное Android-приложение в RuStore.',
      en: 'Interactive 3D globe that lets you tune into thousands of live radio stations worldwide in real time (1,400+ cities and 2,800+ stations). Spin the Earth, aim the tactical crosshairs at glowing city markers, and the tuner automatically snaps to the nearest station with organic analog static while spinning. Features a live astronomical day/night terminator with twilight glow and night city lights. Available both as a web app and as an Android app on RuStore.',
    },
    features: {
      ru: [
        'Интерактивный 3D-глобус с рельефом, линией дня/ночи и телеметрией координат',
        'Тактический прицел наведения с автоматической привязкой к ближайшему городу',
        'Органический аналоговый радиошум при вращении глобуса через Web Audio API',
        'Поиск по станциям, городам, странам и жанрам (Jazz, Rock, Electronic, Classical и др.)',
        'Избранное, случайная станция, переключатель языков RU / EN',
        'Доступно в браузере (GitHub Pages) и на Android в магазине RuStore',
      ],
      en: [
        'Interactive 3D globe with shaded topography, live day/night terminator, and telemetry',
        'Tactical crosshairs that smoothly snap to the nearest broadcasting city',
        'Organic analog radio static while spinning the globe via Web Audio API',
        'Instant search by station, city, country, or genre (Jazz, Rock, Electronic, Classical, etc.)',
        'Favorites, random station jump, and RU / EN localization',
        'Available on the web (GitHub Pages) and on Android via RuStore',
      ],
    },
    stack: ['JavaScript', 'WebGL / 3D', 'Web Audio API', 'Android', 'RuStore'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/RadioEarth',
      live: 'https://xenofff.github.io/RadioEarth/',
      rustore: 'https://www.rustore.ru/catalog/app/com.xenofff.radioearth',
    },
    screenshots: [
      {
        src: '/screenshots/radioearth/desktop.jpg',
        caption: {
          ru: 'Десктоп-версия — 3D-глобус с линией дня и ночи и списком станций',
          en: 'Desktop view — 3D globe with day/night terminator and station list',
        },
      },
      {
        src: '/screenshots/radioearth/mobile-globe.jpg',
        caption: {
          ru: 'Мобильная версия — 3D-глобус, телеметрия и тактический прицел',
          en: 'Mobile view — 3D globe, telemetry, and tactical crosshairs',
        },
      },
      {
        src: '/screenshots/radioearth/mobile-search.jpg',
        caption: {
          ru: 'Мобильная версия — поиск станций по городам, странам и жанрам',
          en: 'Mobile view — search by station, city, country, and genre',
        },
      },
    ],
  },
  {
    slug: 'js-convert',
    title: 'JS-Convert',
    shortDesc: {
      ru: 'Клиентский конвертер файлов без серверов',
      en: '100% client-side file converter',
    },
    fullDesc: {
      ru: 'Бесплатный и полностью клиентский онлайн-конвертер файлов с акцентом на приватность. Вся обработка происходит мгновенно и локально прямо в браузере пользователя — ни один файл не загружается на сервер. Включает десятки инструментов: конвертацию изображений (WebP, PNG, JPG, GIF, SVG, HEIC, AVIF), работу с PDF (объединение, разделение, сжатие, поворот), аудио-инструменты, сжатие изображений и преобразование данных JSON ↔ CSV.',
      en: 'Free, open-source, and 100% client-side file converter built with privacy as the top priority. All processing happens locally in the browser with zero server uploads or accounts required. Includes dozens of tools: image converters (WebP, PNG, JPG, GIF, SVG, HEIC, AVIF), PDF tools (Merge, Split, Compress, Rotate), audio utilities, image compression, and JSON ↔ CSV data transformations.',
    },
    features: {
      ru: [
        '100% клиентская обработка в браузере — файлы никогда не покидают устройство',
        'Конвертеры изображений: WebP, PNG, JPG, GIF, SVG, HEIC, AVIF',
        'PDF-инструменты: сборка из картинок, объединение, разделение, сжатие и поворот',
        'Сжатие изображений, аудио-утилиты и конвертация JSON ↔ CSV',
        'Мультиязычный интерфейс и темная/светлая тема на Tailwind CSS',
      ],
      en: [
        '100% client-side browser processing — zero server uploads',
        'Image converters: WebP, PNG, JPG, GIF, SVG, HEIC, AVIF',
        'PDF tools: image-to-PDF, merge, split, compress, and rotate',
        'Image compressor, audio utilities, and JSON ↔ CSV transformations',
        'Multi-language UI and theme support built with Tailwind CSS',
      ],
    },
    stack: ['JavaScript', 'HTML5', 'Tailwind CSS', 'Client-Side', 'MPA'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/JS-Convert',
      live: 'https://jsconvert.site',
    },
    screenshots: [
      {
        src: '/screenshots/jsconvert/home.png',
        caption: {
          ru: 'Главная страница со списком всех конвертеров и инструментов',
          en: 'Main page with all image, PDF, audio, and data tools',
        },
      },
      {
        src: '/screenshots/jsconvert/converter.png',
        caption: {
          ru: 'Пример конвертера (HEIC в PNG) с drag-and-drop загрузкой',
          en: 'Converter example (HEIC to PNG) with drag-and-drop interface',
        },
      },
    ],
  },
  {
    slug: 'xenvpn',
    title: 'XenVPN',
    shortDesc: {
      ru: 'Telegram-бот продажи VPN-подписок',
      en: 'Telegram bot for VPN subscriptions',
    },
    fullDesc: {
      ru: 'Коммерческий Telegram-бот на базе aiogram 3.x для автоматизированной продажи и продления VLESS-подписок через панель управления Remnawave. Бот поддерживал мгновенную выдачу ключей, одноразовый триал на 1 час и тарифы на 30, 90, 180 и 365 дней. Оплата была реализована через Telegram Stars (XTR) и FreeKassa (RUB) с обработкой вебхуков, а также встроенной реферальной системой и промокодами. Проект успешно работал в продакшене и был закрыт после прекращения работы платёжного шлюза FreeKassa.',
      en: 'Commercial Telegram bot built with aiogram 3.x for automated selling and renewal of VLESS subscriptions via the Remnawave panel. Supported instant key provisioning, a one-time 1-hour trial, and 30/90/180/365-day plans. Integrated dual payment gateways — Telegram Stars (XTR) and FreeKassa (RUB) with webhook verification — alongside promo codes, a referral program, and an admin panel. The service ran in production and was sunset after FreeKassa ceased operations.',
    },
    features: {
      ru: [
        'Автоматическая выдача и продление VLESS-подписок через Remnawave API',
        'Два платёжных шлюза: Telegram Stars (XTR) и FreeKassa (RUB) с webhook-подтверждением',
        'Одноразовый триал на 1 час и гибкие тарифы (30 / 90 / 180 / 365 дней)',
        'Система промокодов двух типов: процентная скидка и мгновенное начисление дней',
        'Реферальная программа (+7 дней за покупки приглашённых пользователей)',
        'Админ-панель: статистика, управление промокодами, начисление дней и рассылки',
      ],
      en: [
        'Automated VLESS subscription provisioning & renewal via Remnawave API',
        'Dual payment integration: Telegram Stars (XTR) & FreeKassa (RUB) webhooks',
        'One-time 1-hour trial and flexible plans (30 / 90 / 180 / 365 days)',
        'Two-tier promo code system: percentage discounts and instant bonus days',
        'Referral program (+7 bonus days for referred user purchases)',
        'Admin panel: analytics, promo code management, manual day grants, and broadcasts',
      ],
    },
    stack: ['Python', 'aiogram 3', 'Remnawave API', 'FreeKassa', 'Telegram Stars', 'SQLite'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/XenVPN',
    },
  },
  {
    slug: 'whisperui',
    title: 'WhisperUI',
    shortDesc: {
      ru: 'Десктоп-интерфейс для транскрипции аудио',
      en: 'Desktop UI for audio transcription',
    },
    fullDesc: {
      ru: 'Десктоп-приложение для транскрипции аудио на базе OpenAI Whisper. Поддерживает облачные API (OpenAI, Groq) и бесплатные локальные модели через LM Studio, а также экспорт субтитров в SRT с гибким лимитом строк.',
      en: 'Desktop application for audio transcription powered by OpenAI Whisper. Supports cloud APIs (OpenAI, Groq) and local models via LM Studio, with customizable SRT subtitle export.',
    },
    features: {
      ru: [
        '3 источника: OpenAI API, Groq API и локальный LM Studio',
        'Экспорт субтитров в формат SRT с таймкодами',
        'Гибкая настройка длины строк и сохранение ключей',
      ],
      en: [
        '3 backends: OpenAI API, Groq API, and local LM Studio',
        'SRT subtitle export with timestamps',
        'Customizable line/word limits and persistent settings',
      ],
    },
    stack: ['JavaScript', 'Node.js', 'OpenAI Whisper', 'Groq API', 'LM Studio'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/WhisperUI',
    },
  },
  {
    slug: 'metaclean',
    title: 'MetaClean',
    shortDesc: {
      ru: 'Веб-инструмент очистки метаданных файлов',
      en: 'Web tool for metadata removal',
    },
    fullDesc: {
      ru: 'Бесплатный клиентский веб-инструмент на Next.js и TypeScript для мгновенного анализа и удаления скрытых метаданных из фотографий (JPG, PNG, WEBP), PDF-документов и текстовых файлов. Вся обработка происходит локально в браузере без загрузки файлов на сервер. Поддерживает точечное удаление GPS-координат, просмотр EXIF-тегов с оценкой приватности, пакетную очистку и подготовку файлов для соцсетей.',
      en: 'Free, 100% client-side web tool built with Next.js and TypeScript for inspecting and stripping hidden metadata from photos (JPG, PNG, WEBP), PDFs, and text files. Everything runs locally in the browser with zero server uploads. Includes GPS coordinate removal, detailed EXIF viewer with privacy scoring, batch cleaning, and social media presets.',
    },
    features: {
      ru: [
        '100% обработка на стороне клиента — файлы не покидают устройство',
        'Удаление EXIF, GPS-координат, модели камеры, софта и временных меток',
        'Просмотр EXIF-данных с поиском, фильтрами и оценкой приватности',
        'Очистка метаданных из PDF-документов и текстовых файлов',
        'Пакетная очистка, режим для соцсетей и переключатель языков RU / EN',
      ],
      en: [
        '100% client-side processing — files never leave your device',
        'Strips EXIF, GPS coordinates, camera model, software tags, and timestamps',
        'Detailed EXIF viewer with search, category filters, and privacy score',
        'Metadata removal for PDF documents and text files',
        'Batch cleaning, social media presets, and RU / EN localization',
      ],
    },
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Client-Side'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/MetaClean',
    },
    screenshots: [
      {
        src: '/screenshots/metaclean/home.jpg',
        caption: {
          ru: 'Главная страница MetaClean с инструментами приватности',
          en: 'MetaClean main page with privacy tools',
        },
      },
      {
        src: '/screenshots/metaclean/photo-clean.png',
        caption: {
          ru: 'Инструмент удаления метаданных из фотографий (JPG, PNG, WEBP)',
          en: 'Photo metadata removal tool (JPG, PNG, WEBP)',
        },
      },
    ],
  },
  {
    slug: 'linguavibe',
    title: 'LinguaVibe 2.0',
    shortDesc: {
      ru: 'Умный ридер для изучения языков с AI',
      en: 'AI-powered language learning reader',
    },
    fullDesc: {
      ru: 'Флагманский мобильный проект для изучения иностранных языков (английский, польский, испанский, немецкий, французский) через чтение живых текстов. Изначально приложение создавалось для личного использования под iOS, чтобы удобно читать статьи на иностранном языке без постоянного переключения в переводчик, и уже позже было выложено в открытый доступ и опубликовано в RuStore для Android. В основе лежит контекстный AI-перевод через Groq API (LLaMA 3.3 70B): каждое слово в тексте интерактивно и раскрывает точный перевод с учётом смысла всего предложения, лемму, грамматический разбор и примеры. Изученные слова сохраняются в личный словарь и закрепляются с помощью системы интервального повторения (SRS по методу Лейтнера). Хотя публичный бэкенд-сервер проекта сейчас отключён, в приложении предусмотрен режим собственного API-ключа (BYOK), позволяющий полноценно пользоваться всеми возможностями.',
      en: 'Flagship mobile application for learning foreign languages (English, Polish, Spanish, German, French) through reading real-world texts. Originally built as a personal iOS tool to read foreign articles seamlessly without switching back and forth to a translator, it was later open-sourced and published on RuStore for Android. Powered by context-aware AI translation via Groq API (LLaMA 3.3 70B), every word in the reader is interactive — revealing sentence-aware translations, lemmas, grammar notes, and usage examples. Saved words flow into a personal dictionary and are reinforced using a Leitner spaced repetition system (SRS). While the hosted backend has been shut down, the app supports Bring Your Own Key (BYOK) mode so every feature remains fully functional.',
    },
    features: {
      ru: [
        'Умный ридер: вставка любого текста или прямой импорт статей по URL с парсингом веб-страниц',
        'Контекстный AI-перевод каждого слова по тапу (Groq API / LLaMA 3.3 70B) с разбором леммы и грамматики',
        'Синтез речи (TTS) для прослушивания правильного произношения слов и фраз',
        'Личный словарь с поиском, ручным добавлением, редактированием и AI-генерацией примеров',
        'Карточки интервального повторения по методу Лейтнера (6 интервалов: от 5 минут до 14 дней)',
        'Плавная 3D-анимация переворота карточек и настраиваемый лимит слов за сессию (10–100)',
        'Режим собственного API-ключа (BYOK) для автономной работы без зависимости от бэкенда',
      ],
      en: [
        'Smart reader: paste any text or import articles directly by URL with web page parsing',
        'Tap-to-translate any word with context-aware AI (Groq API / LLaMA 3.3 70B), lemma, and grammar notes',
        'Text-to-Speech (TTS) playback for accurate word and phrase pronunciation',
        'Personal dictionary with instant search, manual editing, and AI-generated example sentences',
        'Leitner spaced repetition flashcards (6 intervals ranging from 5 minutes to 14 days)',
        'Smooth 3D card-flip animations and configurable session limits (10–100 words)',
        'Bring Your Own Key (BYOK) mode for full functionality without a hosted backend',
      ],
    },
    stack: ['React Native', 'TypeScript', 'iOS', 'Android', 'Groq API', 'LLaMA 3.3', 'SRS'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/LinguaVibe-2.0',
      rustore: 'https://www.rustore.ru/catalog/app/com.xenoff.linguavibe',
    },
  },
  {
    slug: 'r5batterychecker',
    title: 'R5BatteryChecker',
    shortDesc: {
      ru: 'Монитор заряда мыши в трее',
      en: 'Mouse battery tray monitor',
    },
    fullDesc: {
      ru: 'Ультралегкая утилита (~17 КБ) для системного трея Windows, отображающая точный уровень заряда мыши Attack Shark R5 Ultra по 2.4GHz и USB с цветовой индикацией и автозапуском.',
      en: 'Ultra-lightweight (~17 KB) Windows system tray utility displaying the real-time battery level of the Attack Shark R5 Ultra mouse over 2.4GHz and USB.',
    },
    features: {
      ru: [
        'Один исполняемый файл ~17 КБ без зависимостей',
        'Иконка в трее с цветовой индикацией и статусом зарядки',
        'Поддержка 2.4GHz донгла, USB и автозапуска',
      ],
      en: [
        'Single ~17 KB executable with zero dependencies',
        'Color-coded tray icon with charging indicator',
        '2.4GHz dongle, USB, and Windows startup support',
      ],
    },
    stack: ['C#', '.NET', 'Windows Tray', 'HID'],
    status: 'active',
    links: {
      github: 'https://github.com/Xenofff/R5BatteryChecker',
    },
  },
];
