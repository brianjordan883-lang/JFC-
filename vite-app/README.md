# JFC GYM — сайт

React 19 + Vite. Одностраничный сайт зала: расписание, зал, тренеры, запись через WhatsApp.

## Запуск

```bash
cd vite-app
npm install      # один раз
npm run dev      # http://localhost:5173
npm run build    # сборка в папку dist
```

## Где что лежит

```
src/
  config/site.js     контакты, WhatsApp, адрес, ссылка 2ГИС, пункты меню и id секций — менять здесь
  pages/             страницы входа и админ-панели
  admin/             таблица с CRUD, форма, загрузка фото
  api/               данные сайта и правки из админки, демо-вход
  data/              контент: тренеры, расписание, галерея
  assets/            фото (тренеры, галерея) — в формате .webp
  components/        компоненты: Компонент.jsx + Компонент.css рядом
  utils/             хуки и помощники (useReveal и др.)
  index.css          общие стили: переменные, .container, .section, .btn
  theme.css          светлая тема
  responsive.css     общие правила для телефонов
public/              файлы, которые отдаются как есть (grind.webp — фон главного экрана)
```

## Правила, чтобы проект спокойно вырос до 30–40 компонентов

1. **Один компонент — два файла рядом:** `Trainers.jsx` и `Trainers.css`.
2. **CSS-классы с префиксом компонента:** `.trainer-card`, `.schedule-row`, `.footer-item`.
   Без префикса — только общие классы из `index.css` (`.btn`, `.container`, `.section`, `.reveal`).
   Иначе стили одного блока начнут ломать другой.
3. **Контакты и ссылки — только из `config/site.js`.** Не пишите номер телефона или `#trainers`
   прямо в компоненте: id секций берутся из `SECTIONS`, меню — из `NAV_LINKS`.
4. **Контент — в `data/`, не в JSX.** Добавить тренера или фото = поправить один файл в `data/`.
5. **Фото — .webp, до ~300 КБ.** Тренеры ~800 px по длинной стороне, галерея ~1600 px.
6. Если добавляете стиль к элементу с классом `container`, пишите через родителя
   (`.footer .footer-main { padding: … }`): общий `.container` из `index.css` подключается позже
   и иначе перебьёт отступы.
7. Когда компонентов станет много, разложите `components/` по папкам:
   `components/sections/` (Hero, Schedule, Trainers…), `components/ui/` (Modal, кнопки),
   `components/layout/` (Header, Footer).

## Админ-панель и вход

Сайт работает в двух режимах — сам выбирает по файлу `.env.local`:

| | Демо (нет ключей Supabase) | Supabase (ключи есть) |
|---|---|---|
| Вход | admin / admin123, user / user123 | Email + пароль, Google, GitHub, регистрация |
| Где данные | `src/data` + память браузера | база Supabase — правки видят все посетители |
| Фото из админки | в памяти браузера | в хранилище Supabase (bucket `jfc-images`) |

- «Войти» — в шапке сайта. «Админ-панель» появляется в шапке только у админа.
- Вкладки панели: **Тренеры**, **Абонементы**, **Галерея** — добавить, изменить, удалить, поиск.

### Подключение Supabase (один раз)
1. `npm install` — поставит пакет `@supabase/supabase-js`.
2. Supabase → SQL Editor → вставить `supabase/schema.sql` → Run. Затем так же `supabase/seed.sql`.
3. `.env.local`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=sb_publishable_...
   VITE_AUTH_PROVIDERS=google,github
   ```
4. Authentication → URL Configuration: Site URL = адрес сайта, Redirect URLs = `адрес/**` (и `http://localhost:5173/**`).
5. Authentication → Providers → Google / GitHub — включить, вписать Client ID и Secret.
   Callback URL этого проекта Supabase добавить в Google (Authorized redirect URIs) и в GitHub OAuth App.
6. Зарегистрироваться на сайте и выдать себе админа в SQL Editor:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'ВАШ-EMAIL@gmail.com');
   ```
7. На Vercel: те же 3 строки из `.env.local` — в Settings → Environment Variables, затем Redeploy.

## Защита сайта

- **База (Supabase):** читать тренеров, абонементы и галерею могут все; добавлять, менять и удалять — только админ.
  Роль `admin` нельзя выдать себе из браузера — только через SQL Editor. Профили и email других людей скрыты.
- **Фото:** загружать в хранилище может только админ (JPG / PNG / WebP до 5 МБ).
- **Заголовки безопасности** (`vercel.json`): сайт нельзя встроить в чужую страницу (защита от подмены кнопок),
  скрипты грузятся только с самого сайта, данные уходят только в Supabase.
- В `.env.local` / на Vercel кладётся только **publishable / anon key**. Секретный ключ (`service_role`, `sb_secret_…`)
  сайт откажется использовать.

## Как добавить…

- **Фото зала:** файл в `src/assets/gallery/`, строка в `src/data/gallery.js`. Сетка подстроится сама.
- **Тренера:** проще всего — в админ-панели. Или фото в `src/assets/trainers/`, объект в `src/data/trainers.js`
  (тексты в формате `{ ru: '…', ky: '…', en: '…' }`).
- **Занятие в расписание:** `src/data/schedule.js` — порядок не важен, сайт сортирует по времени.
- **Пункт меню:** `NAV_LINKS` в `src/config/site.js` + секция с таким же `id`.
