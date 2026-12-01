<script setup lang="ts">
import type { AboutSchoolProps } from '../model/AboutSchool.types'

defineProps<AboutSchoolProps>()
const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <section class="container pt-10 md:pt-16">
    <div class="grid items-start gap-8 md:grid-cols-[1.25fr_1fr] md:gap-10">
      <div>
        <UiHeading as="h2" variant="custom" class="text-primary-dark text-5xl leading-none font-display font-bold uppercase md:text-6xl">{{ title }}</UiHeading>
        <UiText variant="custom" class="mt-6 text-base leading-snug"><strong>{{ lead }}</strong> {{ description }} <span class="max-md:hidden">{{ universityDescription }}</span></UiText>
      </div>
      <NuxtPicture :src="`${baseURL}${image}`" class="block w-full overflow-hidden rounded-[999px]" :img-attrs="{ class: 'aspect-[2.18] w-full object-cover' }" />
      <UiText variant="custom" class="text-base leading-snug md:hidden">{{ universityDescription }}</UiText>
    </div>
  </section>
</template>
