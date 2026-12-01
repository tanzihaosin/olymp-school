<script setup lang="ts">
import type { SchoolStatisticsProps } from '../model/SchoolStatistics.types'

defineProps<SchoolStatisticsProps>()
const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <section class="container py-12 md:py-16">
    <div class="grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
      <div v-for="(item, index) in items" :key="item.value" :class="index > 0 ? 'md:flex md:flex-col md:items-center' : ''">
        <UiText variant="custom" class="text-primary text-6xl leading-none font-display font-bold uppercase md:text-7xl">{{ item.value }}</UiText>
        <UiText variant="custom" class="mt-5 text-base leading-snug">{{ item.description }}</UiText>
      </div>
      <div class="flex items-start gap-3 md:mt-4">
        <UiText variant="custom" class="text-primary shrink-0 text-6xl leading-none font-display font-bold uppercase md:text-7xl">{{ regions.value }}</UiText>
        <UiText variant="custom" class="text-base leading-snug">{{ regions.description }}</UiText>
      </div>
      <div class="flex items-center gap-4 flex-col min-[520px]:flex-row sm:col-span-2 md:mt-4">
        <NuxtPicture :src="`${baseURL}${illustration}`" class="w-full shrink-0 min-[520px]:w-1/2" :img-attrs="{ class: 'w-full' }" />
        <UiText variant="custom" class="text-base leading-snug">{{ illustrationDescription }}</UiText>
      </div>
    </div>
  </section>
</template>
