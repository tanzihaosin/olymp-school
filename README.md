# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Use Node.js 24.15.0 or newer (or another version supported by Nuxt).

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## GitHub Pages

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The deployment workflow runs on pushes to `main` and can also be started manually from the Actions tab. It generates the static site in `.output/public` and publishes it to GitHub Pages, setting the repository base path automatically.

## Project structure and checks

The source follows the FSD structure used by hsse: `src/app` contains the Nuxt entry point, routes, layouts and global styles; shared UI belongs in `src/shared/ui`. Add FSD layers such as `pages`, `widgets`, `features` and `entities` under `src` as needed.

Run `npm run lint`, `npm run lint:fsd`, `npm run typecheck`, `npm test` and `npm run test:e2e` to check the project. Unit tests go in `src` as `*.test.ts`; end-to-end tests go in `tests/e2e` (install a browser first with `npx playwright install chromium`).

## Яндекс Карты

Карта использует JavaScript API 3.0 и загружается по мере приближения к блоку контактов. Ключ можно переопределить через переменную окружения `NUXT_PUBLIC_YANDEX_MAPS_API_KEY`; для GitHub Pages задайте одноимённую переменную GitHub Actions перед сборкой. В настройках ключа должны быть разрешены домены сайта и локальной разработки. Ключ используется браузером и доступен посетителям.

Отзывы загружаются отдельно через официальный виджет Яндекса. Если API карты недоступен, вместо неё отображается ссылка на Яндекс Карты.

## SEO

Для предпросмотра в социальных сетях задайте `NUXT_PUBLIC_SITE_URL` как полный адрес сайта с базовым путём, например `https://example.com/olymp-school/`. В GitHub Actions адрес Pages определяется автоматически; для собственного домена можно задать одноимённую переменную репозитория.
