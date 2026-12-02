# SkillSwap

Платформа обмена навыками.

Сайт: https://skillswap-59-2.github.io

---

## Быстрый старт

```bash
npm install
npm run dev
```

Открой [http://localhost:5173](http://localhost:5173)

---

## State management

Проект использует **Redux Toolkit**. Store настроен в `src/store/index.ts`.

Для работы со store используй типизированные хуки из `src/store/hooks.ts` — `useAppDispatch` и `useAppSelector` вместо оригинальных из react-redux.

---

## Структура проекта

```
src/
├── api/                  # функции для запросов к серверу
├── app/
│   ├── providers/        # StoreProvider, RouterProvider
│   └── styles/           # global.css с CSS-переменными
├── entities/             # Доменные модели: Skill, User, Request
│   ├── skill/
│   ├── user/
│   └── request/
├── features/             # Фичи: auth, skills, favorites, requests
├── pages/                # Страницы приложения
├── shared/
│   ├── hooks/            # useDebounce, useLocalStorage
│   ├── lib/              # constants, helpers
│   ├── types/            # общие TypeScript-типы
│   └── ui/               # атомарные компоненты
├── store/                # Redux store и типизированные хуки
└── widgets/              # Составные блоки: Header, SkillCard, FiltersBar

```

---

## Работа с API

Функции для запросов находятся в src/api. Они разделены по темам: авторизация,
каталог, профиль, навыки, избранное и уведомления. Общие типы лежат в
src/shared/types/index.ts. Функции можно импортировать из @/api.

Для каталога есть fetchUsers и fetchUserById. В fetchUserById нужно передавать
ID пользователя. fetchUsers и getFavorites возвращают сразу весь список,
поэтому фильтрация делается на фронте.

Для форм с категориями есть getCategories и getSubcategories. После выбора
категории подкатегории можно отфильтровать по category_id.

Для регистрации, входа и профиля есть registerUser, loginUser, getMe и
updateMe. После входа токен сохраняется в браузере и добавляется к запросам
автоматически. Аватар загружается отдельно через uploadMyAvatar.

Свой навык можно получить через getMySkill и изменить через updateMySkill.
Фотографии навыка добавляются и удаляются отдельными запросами. Для избранного
и обмена есть getFavorites, setFavorite и offerExchange.

Уведомления загружаются через getNotifications. После изменения уведомлений
список лучше запросить заново, чтобы на странице появились актуальные данные.

Старые файлы в public/db остались от шаблона и больше не используются.

---

## Доступные скрипты

| Скрипт | Что делает |
|--------|------------|
| `npm run dev` | Запуск dev-сервера |
| `npm run build` | Сборка для продакшена |
| `npm run lint` | Проверка ESLint + Stylelint |
| `npm run lint:fix` | Автоисправление lint-ошибок |
| `npm run format` | Форматирование через Prettier |
| `npm run test` | Запуск тестов |
| `npm run test:watch` | Тесты в watch-режиме |
| `npm run test:coverage` | Покрытие (цель ≥ 70%) |
| `npm run storybook` | Запуск Storybook на порту 6006 |
| `npm run build-storybook` | Сборка Storybook в `storybook-static` |
| `npm run deploy` | Публикация develop на сайт (см. «Публикация сайта») |

---

## Storybook

Компоненты UI Kit из `src/shared/ui` можно посмотреть отдельно от приложения:

```bash
npm run storybook
```

Открой [http://localhost:6006](http://localhost:6006)

Истории лежат рядом с компонентами, например `src/shared/ui/Button/Button.stories.tsx`. Общие стили приложения подключены в `.storybook/preview.ts`.

Сборка статической версии — `npm run build-storybook`, результат в папке `storybook-static` (в git не попадает).

---

## Роутинг

Маршруты объявлены в `src/shared/lib/constants.ts` → `ROUTES`.

Lazy-загрузка уже настроена в `src/app/providers/RouterProvider.tsx`.

Для защищённых маршрутов добавь компонент `PrivateRoute` в `src/features/auth/ui/`.

---

## Переменные окружения

Создай `.env.local` для локальных настроек (в `.gitignore` уже исключён):

```
VITE_APP_TITLE=SkillSwap
```

Доступ в коде: `import.meta.env.VITE_APP_TITLE`

---

## Адрес API

Все запросы отправляются на https://beluza.pythonanywhere.com/api/.

---

## Публикация сайта

Сайт: https://skillswap-59-2.github.io (GitHub Pages, репозиторий `skillswap-59-2/skillswap-59-2.github.io`, ветка `gh-pages`).

Публиковать может участник, принявший приглашение с доступом Write в репозиторий сайта.

Один раз перед первой публикацией — указать в этом проекте скрытую почту GitHub (её адрес на https://github.com/settings/emails):

```bash
git config user.email "…@users.noreply.github.com"
```

Публикация:

```bash
npm run deploy
```

- собирается свежая `develop` с GitHub, а не текущая ветка — незакоммиченные изменения на сайт не попадут;
- в конце должно быть `✔ Файлы отправлены: сборка develop <хеш>`;
- при ошибке — `✖ Ошибка на шаге «…»`. Если шаг не «Отправка на GitHub», на сайт ничего не отправлено. Если ошибка на отправке — открыть сайт и проверить, обновился ли он.

После публикации проверить сайт: обновление GitHub Pages может занять до 10 минут. Открыть сайт, обновить страницу (Ctrl+F5), открыть карточку пользователя и нажать F5 — страница должна открыться снова. При прямом открытии внутренней страницы сервер может вернуть HTTP 404 — это особенность способа публикации через `404.html`, страница при этом работает.

---

## Git-процесс

```
main        ← только стабильный код, не трогаем напрямую
└── develop ← основная ветка разработки, PR только сюда
    └── feature/catalog-filters   ← твоя задача
        └── → PR → code review → merge в develop
```

Перед началом каждой задачи:
```bash
git checkout develop
git pull
git checkout -b feature/название-задачи
```

После завершения:
```bash
git push -u origin feature/название-задачи
# открываешь PR из своей ветки → в develop
```

Ветки называй: `feature/`, `fix/`, `refactor/`, `docs/`, `chore/`

Коммиты по [Conventional Commits](https://www.conventionalcommits.org/ru/):
```
feat: добавить фильтр по категориям
fix: исправить отображение карточки на мобильном
refactor: вынести логику избранного в хук
```

PR — не больше ~200 строк изменений. Вливает только тимлид или его заместитель. `--force` и `merge --no-ff` в `develop` запрещены.

---

## CI

GitHub Actions запускается на каждый push и PR:
- `npm run lint`
- `tsc --noEmit`
- `npm run test`
- `npm run build`

Если CI красный — PR не мержится.

