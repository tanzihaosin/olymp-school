<script setup lang="ts">
import { onKeyStroke, useMediaQuery, useScrollLock } from '@vueuse/core'
import type { AppHeaderProps } from '../model/AppHeader.types'

defineProps<{ config: AppHeaderProps }>()
const open = defineModel<boolean>({ default: false })
const panel = ref<HTMLElement | null>(null)
const route = useRoute()
const isDesktop = useMediaQuery('(min-width: 80rem)')
const isLocked = useScrollLock(import.meta.client ? document.documentElement : null)
let previousFocus: HTMLElement | null = null

function close() {
  open.value = false
}

watch(open, async (value) => {
  isLocked.value = value
  if (!import.meta.client) return
  if (value) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    await nextTick()
    if (open.value) panel.value?.focus()
  } else {
    await nextTick()
    previousFocus?.focus()
    previousFocus = null
  }
})

function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !panel.value) return
  const elements = Array.from(
    panel.value.querySelectorAll<HTMLElement>(
      'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => element.getClientRects().length > 0)
  const first = elements[0]
  const last = elements[elements.length - 1]
  if (!first || !last) {
    event.preventDefault()
    panel.value.focus()
  } else if (
    event.shiftKey &&
    (document.activeElement === first || document.activeElement === panel.value)
  ) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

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
          ref="panel"
          role="dialog"
          aria-modal="true"
          aria-label="Меню навигации"
          tabindex="-1"
          class="mobile-menu-panel absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-white px-6 pb-8 outline-none sm:max-w-sm"
          @keydown="trapFocus"
        >
          <div class="flex justify-end py-4">
            <UiAction
              variant="custom"
              size="custom"
              aria-label="Закрыть меню"
              class="text-primary hover:text-primary-dark size-10 text-3xl leading-none focus-visible:outline-offset-4"
              @click="close"
              ><span aria-hidden="true">×</span></UiAction
            >
          </div>
          <nav aria-label="Основная навигация">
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
