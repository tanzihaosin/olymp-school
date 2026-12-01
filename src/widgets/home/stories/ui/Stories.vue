<script setup lang="ts">
import type { StoriesProps, Story } from '../model/Stories.types'

const props = defineProps<StoriesProps>()
const baseURL = useRuntimeConfig().app.baseURL
const open = ref(false)
const frameIndex = ref(0)
const progress = ref(0)
const direction = ref<'next' | 'previous'>('next')
const frames = computed(() => props.items.flatMap(item => item.frames.map(frame => ({ ...frame, title: item.title }))))
const currentFrame = computed(() => frames.value[frameIndex.value])
let timer: ReturnType<typeof setInterval> | undefined
const labels = computed(() => props.items.map(item => item.title))
const options = {
  slidesPerView: 2,
  spaceBetween: 24,
  breakpoints: {
    768: { slidesPerView: 3, spaceBetween: 24 },
    1024: { slidesPerView: 5, spaceBetween: 30 },
  },
}

function showStory(item: Story) {
  frameIndex.value = props.items.slice(0, props.items.indexOf(item)).reduce((count, story) => count + story.frames.length, 0)
  open.value = true
}

function next() {
  direction.value = 'next'
  if (frameIndex.value < frames.value.length - 1) frameIndex.value++
  else open.value = false
}

function previous() {
  direction.value = 'previous'
  if (frameIndex.value > 0) frameIndex.value--
}

watch([open, frameIndex], ([isOpen]) => {
  clearInterval(timer)
  progress.value = 0
  if (!isOpen) return
  const started = Date.now()
  timer = setInterval(() => {
    progress.value = Math.min(100, (Date.now() - started) / 500)
    if (progress.value >= 100) next()
  }, 100)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section aria-label="Истории Олимпиадных школ" class="relative mt-6 pb-10 md:-mt-40">
    <div class="container">
      <UiSwiper :options="options" :slide-labels="labels" :navigation="false">
        <swiper-slide v-for="item in items" :key="item.image">
          <UiAction variant="custom" size="custom" :aria-label="`Открыть: ${item.title}`" class="block w-full overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2" @click="showStory(item)">
            <NuxtPicture :src="`${baseURL}${item.image}`" :alt="item.title" class="block w-full" :img-attrs="{ class: 'block w-full', loading: 'lazy' }" />
          </UiAction>
        </swiper-slide>
        <template #controls="{ activePage, pageCount }">
          <div v-if="pageCount > 1" class="mt-5 h-1 bg-primary/20" aria-hidden="true">
            <div class="h-full bg-primary transition-transform duration-300 motion-reduce:transition-none" :style="{ width: `${100 / pageCount}%`, transform: `translateX(${activePage * 100}%)` }" />
          </div>
        </template>
      </UiSwiper>
    </div>
    <UiModal v-model="open" appearance="bare" :aria-label="currentFrame?.title" @keydown.left.prevent="previous" @keydown.right.prevent="next">
      <div v-if="currentFrame" class="relative mx-auto w-full pt-5">
        <div class="absolute inset-x-0 top-0 z-10 flex gap-1" aria-hidden="true">
          <div v-for="(_, index) in frames" :key="index" class="h-1 flex-1 overflow-hidden rounded-full bg-white/70">
            <div class="h-full bg-primary transition-[width] duration-100 motion-reduce:transition-none" :style="{ width: `${index < frameIndex ? 100 : index === frameIndex ? progress : 0}%` }" />
          </div>
        </div>
        <Transition :name="`story-${direction}`" mode="out-in">
          <div :key="currentFrame.image" class="relative mx-auto w-fit max-w-full">
            <NuxtPicture :src="`${baseURL}${currentFrame.image}`" :alt="currentFrame.title" class="block" :img-attrs="{ class: 'block max-h-[90dvh] max-w-full rounded-md object-contain' }" />
            <UiAction v-if="currentFrame.link" :to="currentFrame.link" variant="secondary" class="absolute! bottom-2 left-1/2 w-[82%] max-w-[375px] -translate-x-1/2 px-2! py-2! text-center text-sm! whitespace-nowrap sm:py-4! sm:text-base!" @click="open = false">{{ currentFrame.linkText }}</UiAction>
          </div>
        </Transition>
        <UiAction variant="custom" size="custom" aria-label="Закрыть истории" icon="close" icon-class="size-7" class="absolute top-5 right-0 z-10 size-10 text-white focus-visible:outline-2" @click="open = false" />
        <UiAction variant="custom" size="custom" aria-label="Предыдущая история" :disabled="frameIndex === 0" class="absolute top-1/2 left-0 z-10 size-10 -translate-y-1/2 text-[#edd9ff] disabled:opacity-30" @click="previous"><UiSvg name="chevron-right" class="h-[19px] w-[11px] rotate-180" /></UiAction>
        <UiAction variant="custom" size="custom" aria-label="Следующая история" class="absolute top-1/2 right-0 z-10 size-10 -translate-y-1/2 text-[#edd9ff]" @click="next"><UiSvg name="chevron-right" class="h-[19px] w-[11px]" /></UiAction>
      </div>
    </UiModal>
  </section>
</template>

<style scoped>
.story-next-enter-active,
.story-next-leave-active,
.story-previous-enter-active,
.story-previous-leave-active {
  transition: transform 180ms ease, opacity 180ms ease;
}
.story-next-enter-from,
.story-previous-leave-to {
  transform: translateX(24px);
  opacity: 0;
}
.story-next-leave-to,
.story-previous-enter-from {
  transform: translateX(-24px);
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .story-next-enter-active,
  .story-next-leave-active,
  .story-previous-enter-active,
  .story-previous-leave-active {
    transition: none;
  }
}
</style>
