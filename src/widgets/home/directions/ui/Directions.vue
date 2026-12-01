<script setup lang="ts">
import type { DirectionsProps } from '../model/Directions.types'
import DirectionCard from './DirectionCard.vue'

defineProps<DirectionsProps>()
</script>

<template>
  <section id="direction" class="container overflow-hidden py-12 md:py-20">
    <UiHeading as="h2" variant="custom" class="font-display text-primary-dark text-4xl leading-none font-bold uppercase md:text-6xl">{{ title }}</UiHeading>
    <UiText variant="custom" class="mt-5 max-w-[790px] text-xl sm:mt-8">{{ description }}</UiText>

    <div class="mt-5 flex flex-col gap-4 lg:mt-8 lg:flex-row lg:items-stretch">
      <div class="bg-primary-accent flex items-center justify-center rounded-[26px] px-7 py-5 text-xl font-medium text-white sm:text-4xl lg:min-h-[110px] lg:w-[200px] lg:shrink-0">{{ olympiads.main }}</div>
      <div class="bg-primary-light flex flex-col overflow-hidden rounded-[26px] lg:min-h-[110px] lg:flex-row lg:shrink-0">
        <div class="bg-primary-accent flex items-center justify-center rounded-[26px] px-7 py-5 text-xl font-medium text-white sm:text-4xl lg:w-[206px]">{{ olympiads.group }}</div>
        <div class="flex flex-wrap content-center gap-2 px-7 py-4 lg:w-[205px]">
          <span v-for="item in olympiads.groupItems" :key="item" class="border-primary-accent flex min-h-8 grow items-center justify-center rounded-lg border px-2 text-xs">{{ item }}</span>
        </div>
      </div>
      <div class="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:content-center">
        <span v-for="item in olympiads.other" :key="item" class="border-primary-accent bg-primary-light flex min-h-8 items-center justify-center rounded-lg border px-4 text-center text-xs">{{ item }}</span>
      </div>
    </div>

    <div class="mt-8 flex flex-col gap-12 sm:mt-8">
      <div class="from-profi-start to-profi-end overflow-hidden rounded-2xl bg-linear-to-r">
        <div class="flex flex-col items-end gap-6 pt-7 pl-5 md:flex-row md:gap-10 md:pl-8">
          <div class="bg-primary-light mr-5 mb-0 max-w-[450px] rounded-xl px-5 py-4 text-base md:mb-7">
            <UiText v-for="paragraph in profi.paragraphs" :key="paragraph" variant="custom" class="not-first:mt-4">{{ paragraph }}</UiText>
          </div>
          <NuxtPicture :src="profi.image" class="block w-full max-w-[550px] md:ml-auto" :img-attrs="{ class: 'w-full' }" />
        </div>
      </div>

      <div class="flex flex-col gap-5">
        <DirectionCard v-for="item in items" :key="item.title" :item="item" :background-image="backgroundImage" :action-text="actionText" />
      </div>
    </div>
  </section>
</template>
