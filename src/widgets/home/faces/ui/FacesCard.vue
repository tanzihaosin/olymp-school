<script setup lang="ts">
import type { FacesProps } from '../model/Faces.types'

defineProps<{ face: FacesProps['items'][number], expandText: string, collapseText: string }>()
const expanded = ref(false)
</script>

<template>
  <article class="faces-card h-full rounded-3xl bg-linear-to-br from-faces-start to-faces-end px-5 py-7 text-white md:rounded-2xl md:p-12">
    <div class="col-span-2 hidden items-center justify-between md:flex">
      <UiSvg name="faces-osh" class="h-auto w-36" />
      <UiSvg name="faces-mipt" class="h-auto w-24" />
    </div>
    <NuxtImg :src="face.image" :alt="face.name" class="mx-auto mb-3 size-30 rounded-full border-2 border-white object-cover object-top md:mb-0 md:aspect-6/7 md:h-full md:max-h-130 md:w-full md:rounded-4xl md:border-0" />
    <div>
      <UiHeading as="h3" variant="custom" class="mb-2 text-center text-base leading-tight font-bold md:mb-5 md:text-left md:font-display md:text-5xl md:leading-none lg:text-6xl">{{ face.name }}</UiHeading>
      <div class="mb-6 flex flex-col items-center gap-1 md:mb-8 md:flex-row md:flex-wrap md:justify-start md:gap-2">
        <span v-for="tag in face.tags" :key="tag" class="rounded-full bg-white px-3 py-1 text-xs font-bold text-faces-tag first-letter:lowercase md:px-4 md:py-2 md:text-sm">{{ tag }}</span>
      </div>
      <div class="leading-tight md:leading-snug">
        <p>{{ face.intro }}</p>
        <div class="faces-card__more" :class="{ 'faces-card__more--open': expanded }">
          <div class="min-h-0 overflow-hidden">
            <p v-for="paragraph in face.more" :key="paragraph" class="mt-4">{{ paragraph }}</p>
          </div>
        </div>
        <button type="button" class="mt-4 cursor-pointer font-bold underline underline-offset-2" @click="expanded = !expanded">{{ expanded ? collapseText : expandText }}</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
@media (min-width: 48rem) {
  .faces-card {
    display: grid;
    grid-template-columns: 42% minmax(0, 1fr);
    column-gap: 4.5%;
    row-gap: 2rem;
  }
}

.faces-card__more {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 300ms ease;
}

.faces-card__more--open { grid-template-rows: 1fr; }

@media (prefers-reduced-motion: reduce) {
  .faces-card__more { transition: none; }
}
</style>
