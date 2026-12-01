import tailwindcss from '@tailwindcss/vite'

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
  srcDir: './src',
  dir: { app: 'app/entrypoint', pages: 'app/routes', layouts: 'app/layouts' },
  css: ['~/app/styles/main.css'],
  components: [{ path: './shared/ui', prefix: 'ui', extensions: ['vue'] }],
  vite: { plugins: [tailwindcss()] },
  svgo: { defaultImport: 'component', componentPrefix: 'icon', autoImportPath: false },
})
