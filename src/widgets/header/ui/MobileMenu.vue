<script setup lang="ts">
import { onKeyStroke, useMediaQuery, useScrollLock } from '@vueuse/core'
import type { AppHeaderProps } from '../model/AppHeader.types'

defineProps<{ config: AppHeaderProps }>()
const open = defineModel<boolean>({ default: false })
const route = useRoute()
const isDesktop = useMediaQuery('(min-width: 80rem)')
const isLocked = useScrollLock(import.meta.client ? document.documentElement : null)

function close() {
  open.value = false
}

watch(open, (value) => { isLocked.value = value })

watch(isDesktop, (value) => {
  if (value) close()
})
watch(() => route.fullPath, close)
onKeyStroke('Escape', () => {
  if (open.value) close()
})
onBeforeUnmount(() => {
  isLocked.value = false
})
</script>

<template>
  <Teleport to="body">
    <Transition name="mobile-menu">
      <div v-if="open" class="fixed inset-0 z-50 bg-black/50 xl:hidden" @click.self="close">
        <div
          id="mobile-menu"
          class="mobile-menu-panel absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-white px-6 pb-8 outline-none sm:max-w-sm"
        >
          <div class="flex justify-end py-4">
            <UiAction
              variant="custom"
              size="custom"
              class="text-primary hover:text-primary-dark size-10 text-3xl leading-none focus-visible:outline-offset-4"
              @click="close"
              ><span>×</span></UiAction
            >
          </div>
          <nav>
            <ul class="flex flex-col gap-6 text-lg font-semibold">
              <li v-for="item in config.nav" :key="item.link">
                <UiAction
                  :to="item.link"
                  variant="custom"
                  size="custom"
                  class="hover:text-primary-dark focus-visible:outline-offset-4"
                  @click="close"
                  >{{ item.text }}</UiAction
                >
              </li>
            </ul>
          </nav>
          <UiAction
            :to="config.cta.link"
            target="_self"
            class="mt-10 self-start focus-visible:outline-offset-4"
            @click="close"
            >{{ config.cta.text }}</UiAction
          >
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 250ms ease;
}
.mobile-menu-enter-active .mobile-menu-panel,
.mobile-menu-leave-active .mobile-menu-panel {
  transition: transform 250ms ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}
.mobile-menu-enter-from .mobile-menu-panel,
.mobile-menu-leave-to .mobile-menu-panel {
  transform: translateX(100%);
}
@media (prefers-reduced-motion: reduce) {
  .mobile-menu-enter-active,
  .mobile-menu-leave-active,
  .mobile-menu-enter-active .mobile-menu-panel,
  .mobile-menu-leave-active .mobile-menu-panel {
    transition-duration: 0ms;
  }
}
</style>
