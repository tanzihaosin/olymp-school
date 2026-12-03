<script setup lang="ts">
import type { GrantsHeroProps } from '../model/GrantsHero.types'

defineProps<GrantsHeroProps>()
</script>

<template>
  <section class="container mt-4">
    <div class="relative isolate overflow-hidden rounded-4xl px-5 pt-10 pb-6 lg:px-14 lg:pb-14">
      <NuxtImg :src="background" alt="" class="absolute inset-0 -z-20 size-full object-cover" />
      <NuxtImg :src="image" alt="" class="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-2/5 max-w-lg sm:block" />
      <UiHeading as="h1" variant="custom" class="max-w-4xl font-display text-4xl leading-none font-bold text-white md:text-5xl lg:text-7xl">
        {{ title }}
        <span class="mt-3 block max-w-3xl text-2xl leading-tight md:text-3xl lg:text-4xl">{{ subtitle }}</span>
      </UiHeading>
      <div class="relative mt-12 flex max-w-xl flex-col items-start gap-5 rounded-4xl bg-white/90 px-5 pt-9 pb-6 lg:mt-10 lg:bg-white lg:px-12">
        <UiText as="span" variant="custom" class="absolute top-0 right-0 -translate-y-1/2 rounded-xl bg-primary p-2 text-sm text-white sm:text-base">{{ deadline }}</UiText>
        <UiText variant="custom" class="text-base lg:text-xl">{{ description }}</UiText>
        <UiAction :to="action.link" target="_blank" variant="secondary" class="w-full text-center sm:w-auto">{{ action.text }}</UiAction>
      </div>
    </div>
  </section>
</template>
