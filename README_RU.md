# gulp-lonrav — система сборки статических сайтов

Современная сборка на **Gulp 5** для создания статических сайтов: лендингов, многостраничных сайтов и шаблонов CMS.  
Ориентирована на производительность, гибкость и удобство разработки.

---

## Подходит для

- Лендингов и презентационных страниц
- Многостраничных корпоративных сайтов
- Статических сайтов, размещаемых на CDN или простом хостинге
- Шаблонов для CMS (с ручной интеграцией)

## Не подходит для

- Одностраничных или серверных приложений (React / Vue / Next.js / Nuxt)
- Проектов, где лучше использовать Vite или другие инструментальные цепочки

---

## Требования

Необходим **Node.js >= 20**.  
Поддерживаются `npm`, `pnpm` и `yarn`.

---

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
# или
pnpm install
# или
yarn install
```

### 2. Разработка

```bash
npm run dev
```

Запускает BrowserSync dev-сервер на **http://localhost:3000**, компилирует шаблоны, стили и скрипты на лету, следит за изменениями.

### 3. Продакшен-сборка

```bash
npm run build
```

Готовый оптимизированный сайт помещается в `public/`.

### 4. Просмотр

```bash
npm run preview
```

Собирает в `public/` и запускает локальный сервер.

---

## Доступные команды

| Команда | Описание |
|---|---|
| `npm run dev` | Dev-сервер с watch и live reload |
| `npm run build` | Полная продакшен-сборка |
| `npm run build:fast` | Быстрая сборка с профилем `basic` (пропускает тяжёлые шаги) |
| `npm run preview` | Продакшен-сборка + локальный сервер |
| `npm run clean` | Удалить `dist/` и `public/` |
| `npm run lint` | ESLint + Stylelint |
| `npm run format` | Prettier |
| `npm run check` | `lint` + `build` |
| `npm run lint:report` | Записать JSON-отчёты в `reports/` |
| `npm run ci:quality` | `lint:report` + `validate` |

---

## Структура проекта

```text
gulp-lonrav/
├── src/              # Исходные файлы
│   ├── pages/        # Входные шаблоны → компилируются в отдельные HTML-файлы
│   ├── styles/       # Sass / SCSS / PostCSS / Tailwind
│   ├── scripts/      # JavaScript-модули (esbuild)
│   ├── assets/       # Изображения, шрифты, иконки, фавиконки
│   ├── shared/       # Partials, layouts, includes
│   └── static/       # Копируется как есть в корень output
├── dist/             # Вывод dev-сборки (генерируется)
├── public/           # Вывод продакшен-сборки (генерируется)
├── gulp/             # Реализации задач Gulp
├── config/           # Конфигурация сборки
├── gulpfile.js       # Точка входа задач
├── user.config.js    # Локальные переопределения (не коммитится)
└── package.json
```

Минимально необходимая структура `src/`:

```text
src/
  pages/
    index.html        ← обязательно
  styles/
    main.scss         ← обязательно
  scripts/
    main.js           ← обязательно
  assets/
    favicons/
      favicon.svg     ← нужен при включённой генерации фавиконок
```

---

## Конфигурация

Поведение сборки управляется файлами в `config/`. Это обычные ES-модули.

| Файл | Назначение |
|---|---|
| `config/features.js` | Включение / выключение опциональных модулей |
| `config/paths.js` | Пути исходников и вывода |
| `config/site.js` | `siteUrl`, `basePath`, `linksMode` |
| `config/styles.js` | Движок стилей, PostCSS |
| `config/scripts.js` | JS target, format, code splitting |
| `config/templates.js` | Движок шаблонов, минификация |
| `config/images.js` | Форматы, качество, WebP/AVIF |
| `config/svg.js` | Оптимизация SVG и спрайт |
| `config/favicons.js` | Генерация фавиконок |
| `config/seo.js` | Sitemap и robots.txt |
| `config/versioning.js` | Хэширование ассетов |
| `config/i18n.js` | Локализация |

### Переопределения на уровне проекта

Создайте `config.js` в корне проекта — файл глубоко мерджится при запуске, исходники сборки остаются нетронутыми:

```js
// config.js
export const site = {
  siteUrl: 'https://example.com',
  basePath: '/my-site',
};

export const styles = {
  engine: 'tailwind',
};
```

---

## Переменные окружения

Скопируйте `.env.example` в `.env`:

```
SITE_URL=https://example.com
SITE_BASE_PATH=/my-site
SITE_NAME=My Project
SITE_SHORT_NAME=Project
```

Читаются автоматически через `config/site.js`.

---

## Движки шаблонов

По умолчанию — HTML с поддержкой `@include`. Дополнительные движки поддерживаются, но **не установлены**:

```bash
npm i -D pug
npm i -D ejs
npm i -D nunjucks
npm i -D handlebars
```

Укажите движок в `config.js`:

```js
export const templates = {
  engine: 'pug', // 'html' | 'pug' | 'ejs' | 'nunjucks' | 'handlebars'
};
```

---

## Стили

По умолчанию SCSS + PostCSS (autoprefixer + cssnano в продакшене).

```js
// config.js
export const styles = {
  engine: 'scss', // 'scss' | 'css' | 'tailwind'
};
```

### Tailwind CSS

```bash
npm i -D tailwindcss
```

Создайте `tailwind.config.js`, затем задайте `engine: 'tailwind'` в `config.js`.

---

## JavaScript

Сборка через **esbuild**. TypeScript поддерживается из коробки.

```js
// config.js
export const scripts = {
  target: 'es2018',
  format: 'esm',    // 'esm' | 'cjs' | 'iife'
  splitting: false,  // включить для dynamic import chunks
};
```

---

## Флаги фич

Управляются в `config/features.js`. Выключение модулей — штатный сценарий.

**Строгая политика**: если фича выключена, но входные файлы существуют — dev предупреждает, build падает.

Основные флаги:

| Фича | По умолчанию | Описание |
|---|---|---|
| `favicons.enabled` | `true` | Генерация фавиконок из `favicon.svg` |
| `svgSprite.enabled` | `true` | SVG-спрайт из `src/assets/icons/` |
| `static.enabled` | `true` | Копирование `src/static/**` в корень output |
| `media.audio.enabled` | `false` | Транскодирование аудио |
| `media.video.enabled` | `false` | Транскодирование видео |
| `versioning.enabled` | `true` | Хэширование ассетов |
| `i18n.enabled` | `false` | Мультиязычная сборка |
| `seo.sitemap` | `true` | Генерация `sitemap.xml` |
| `seo.robots` | `true` | Генерация `robots.txt` |

---

## Профили сборки

| Профиль | Описание |
|---|---|
| `full` | Все оптимизации (по умолчанию) |
| `basic` | Отключает фавиконки, спрайт, static, медиа, versioning, отчёт |
| `no-favicons` | Только фавиконки выключены |
| `no-sprite` | Только SVG-спрайт выключен |

```bash
GULP_LONRAV_PROFILE=basic npm run build
# или
npm run build -- --profile basic
```

`npm run build:fast` использует профиль `basic` автоматически.

---

## Мультиязычность (i18n)

1. Создайте `src/data/locales/en.json`, `ru.json` и т.д. с плоскими объектами ключ-значение.
2. Включите в `config.js`:

   ```js
   export const features = {
     i18n: { enabled: true, defaultLocale: 'en', locales: ['en', 'ru'] },
   };
   ```

3. Используйте `$t('key')` в шаблонах. Для каждого языка генерируется отдельный каталог output.

---

## Инструменты качества

Линтинг запускается автоматически при старте `npm run dev` и перед `npm run build`. При `npm run preview` пропускается.

- **ESLint** — `eslint.config.js`
- **Stylelint** — `stylelint.config.js`
- **Prettier** — `prettier.config.js` (не CI-барьер; запускайте `npm run format` локально)
- **validateStructure** — проверяет обязательные точки входа (dev: warn / build: fail)
- **validateAssets** — проверяет ссылки на ассеты в HTML (dev: warn / build: fail)

---

## Страница документации

Запустите `npm run dev` и откройте **http://localhost:3000/docs.html** — интерактивная справка со структурой проекта, руководствами по фичам, FAQ и примерами синтаксиса шаблонов.

Версия на английском — [README.md](README.md).

---

## Лицензия

MIT
