<script setup lang="ts">
const visible = ref(false)
let observer: IntersectionObserver | null = null

function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

onMounted(() => {
  const footer = document.getElementById('footer')
  if (!footer) return

  if (!('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(([entry]) => {
    visible.value = !!entry?.isIntersecting
  })
  observer.observe(footer)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 motion-reduce:transition-none"
    leave-active-class="transition duration-200 motion-reduce:transition-none"
    enter-from-class="translate-y-2 opacity-0"
    leave-to-class="translate-y-2 opacity-0"
  >
    <UiAction
      v-if="visible"
      type="button"
      icon="arrow-up"
      icon-class="size-6"
      variant="custom"
      size="custom"
      class="fixed right-8 bottom-8 z-40 size-10 rounded-full border border-white bg-primary-dark text-white hover:bg-white hover:text-primary-dark max-md:hidden!"
      @click="scrollToTop"
    />
  </Transition>
</template>
