import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/scripts',
    '@vueuse/nuxt/module',
    'nuxt-svgo',
    'nuxt-swiper',
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: { typeCheck: true },
  runtimeConfig: { public: { yandexMapsApiKey: 'a91fa4b8-dbd9-485a-89ea-d5993f328064' } },
  srcDir: './src',
  dir: { app: 'app/entrypoint', pages: 'app/routes', layouts: 'app/layouts' },
  css: ['~/app/styles/main.css'],
  components: [{ path: './shared/ui', prefix: 'ui', extensions: ['vue'] }],
  vite: { plugins: [tailwindcss()] },
  image: {
    dirs: [resolve(process.cwd(), 'public')],
    providers: {
      public: { provider: resolve(process.cwd(), 'src/shared/lib/image-provider/index.ts') },
    },
  },
  svgo: { defaultImport: 'component', componentPrefix: 'icon', autoImportPath: false },
})
