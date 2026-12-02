<script setup lang="ts">
import type { SubjectHeroProps } from '../model/SubjectHero.types'

defineProps<SubjectHeroProps>()
</script>

<template>
  <section class="container my-10 flex flex-col items-center gap-5 md:flex-row md:justify-between">
    <div class="flex flex-col items-center text-center md:block md:text-left">
      <UiText variant="custom" class="text-lg font-bold sm:text-2xl lg:text-3xl">
        <span class="font-display">{{ schoolNameAccent }}</span> {{ schoolName }}
      </UiText>
      <UiHeading as="h1" variant="custom" uppercase class="mt-3 text-3xl leading-tight font-extrabold text-primary sm:text-5xl lg:text-7xl">{{ title }}</UiHeading>
      <UiText variant="custom" class="mt-7 max-w-112.5 text-base font-semibold sm:text-lg lg:text-xl">{{ description }}</UiText>
    </div>
    <NuxtImg :src="image" class="w-full max-w-87.5 lg:max-w-125" alt="" />
  </section>
</template>
