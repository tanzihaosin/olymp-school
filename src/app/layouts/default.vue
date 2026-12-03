<script setup lang="ts">
import { AppHeader } from '~/widgets/header'
import { AppFooter } from '~/widgets/footer'
import { ScrollToTop } from '~/features/scroll-to-top'
import { useTimeoutFn } from '@vueuse/core'
import { Preloader } from '~/shared/ui/preloader'

const menuOpen = ref(false)
const route = useRoute()
const appReady = ref(false)
const minimumTimeElapsed = ref(false)
const { start } = useTimeoutFn(() => { minimumTimeElapsed.value = true }, 500, { immediate: false })
const loading = computed(() => !appReady.value || !minimumTimeElapsed.value)

onMounted(() => {
  appReady.value = true
  start()
})

useHead({ noscript: [{ innerHTML: '<style>.site-preloader{display:none!important}</style>' }] })
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Preloader :visible="loading" />
    <AppHeader v-model="menuOpen" :variant="route.meta.header === 'grants' ? 'grants' : 'default'" />
    <main class="flex flex-1 flex-col" :inert="menuOpen || undefined">
      <slot />
    </main>
    <AppFooter />
    <ScrollToTop />
  </div>
</template>
