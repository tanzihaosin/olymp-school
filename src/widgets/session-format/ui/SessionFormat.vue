<script setup lang="ts">
import type { SessionFormatProps } from '../model/SessionFormat.types'
import { sessionFormatData } from '../model/SessionFormat.data'

withDefaults(defineProps<Partial<SessionFormatProps>>(), {
  title: sessionFormatData.title,
  duration: sessionFormatData.duration,
  durationLabel: sessionFormatData.durationLabel,
  format: sessionFormatData.format,
  description: sessionFormatData.description,
  features: () => sessionFormatData.features,
  images: () => sessionFormatData.images,
})

const imageLayout = ['col-span-1', 'col-span-2', 'col-span-3 lg:col-span-2', 'col-span-3 lg:col-span-2', 'col-span-2', 'col-span-1', 'col-span-1', 'col-span-2', 'col-span-3 lg:col-span-2']
</script>

<template>
  <section class="container overflow-hidden">
    <div class="space-y-9">
      <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
      <div class="flex flex-col items-start gap-2 min-[660px]:flex-row min-[660px]:items-center min-[660px]:gap-5 lg:gap-24">
        <UiHeading as="h3" variant="custom" class="font-display text-primary flex shrink-0 items-center gap-3 text-6xl font-bold">
          {{ duration }} <UiText as="span" variant="custom" class="font-sans text-foreground text-base font-medium">{{ durationLabel }}</UiText>
          <span class="pt-2 text-3xl">{{ format }}</span>
        </UiHeading>
        <UiText variant="custom" class="max-w-[500px] text-sm font-medium min-[660px]:text-base">{{ description }}</UiText>
      </div>
      <ul class="flex flex-wrap gap-2 lg:gap-4">
        <li v-for="feature in features" :key="feature" class="bg-primary-light rounded-4xl px-3.5 py-2.5 text-base leading-5 font-semibold lg:px-7 lg:py-5 lg:text-2xl lg:leading-6">{{ feature }}</li>
      </ul>
      <div class="grid grid-cols-3 gap-3 md:gap-5 lg:grid-cols-5">
        <div v-for="(image, index) in images" :key="image" class="overflow-hidden max-lg:max-h-[90px] max-lg:rounded-full" :class="imageLayout[index % imageLayout.length]">
          <NuxtImg :src="image" loading="lazy" class="h-full w-full object-cover object-center" />
        </div>
      </div>
      <div v-if="action" class="flex justify-center">
        <UiAction :to="action.link" variant="secondary" class="max-w-[260px] text-center">{{ action.text }}</UiAction>
      </div>
    </div>
  </section>
</template>
