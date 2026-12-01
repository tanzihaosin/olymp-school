<script setup lang="ts">
import type { HeroSectionProps } from '../model/HeroSection.types'

defineProps<HeroSectionProps>()
const baseURL = useRuntimeConfig().app.baseURL
const image = (name: string) => `${baseURL}images/hero/${name}`
</script>

<template>
  <section class="hero relative overflow-hidden rounded-b-3xl bg-primary text-white">
    <picture class="absolute inset-0" aria-hidden="true">
      <source media="(min-width: 850px)" :srcset="image('main.png')" />
      <source media="(min-width: 680px)" :srcset="image('main_medium.png')" />
      <img :src="image('main_mob.png')" alt="" class="size-full object-cover object-top" />
    </picture>
    <div class="container relative py-10 md:pt-8 md:pb-20">
      <div class="mb-10 flex items-center gap-3 text-sm font-semibold md:mb-14 md:text-base">
        <span>При поддержке</span>
        <img :src="image('sber.png')" alt="Сбер" class="w-24 md:w-40" />
      </div>
      <div class="flex flex-wrap items-start gap-x-5 gap-y-3">
        <h1 class="text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.05] font-black uppercase">
          {{ title }}<br />{{ subtitle }}
        </h1>
        <p class="max-w-40 pt-1 text-sm leading-tight font-semibold md:text-base">{{ season }}</p>
      </div>
      <div class="mt-8 flex flex-col gap-10 md:mt-12 md:flex-row md:justify-between">
        <div class="flex max-w-md flex-col items-start gap-7">
          <p class="text-lg font-bold md:text-2xl">{{ description }}</p>
          <UiAction :to="action.link" variant="custom" size="custom" class="hidden rounded-full bg-white px-8 py-4 font-bold text-primary hover:bg-white/90 focus-visible:outline-offset-4 md:inline-flex">{{ action.text }}</UiAction>
        </div>
        <ul class="flex flex-col items-end gap-4 md:gap-6">
          <li v-for="(benefit, index) in benefits" :key="benefit" class="flex items-center gap-3" :class="{ 'md:mr-0': index === 0, 'md:mr-10': index === 1, 'md:mr-20': index === 2 }">
            <img :src="image(`arrow${index + 1}.svg`)" alt="" class="size-8 shrink-0 md:size-12" />
            <span class="bg-primary px-5 py-3 text-base font-bold md:px-8 md:text-xl">{{ benefit }}</span>
          </li>
        </ul>
        <UiAction :to="action.link" variant="custom" size="custom" class="w-full rounded-full bg-white px-8 py-4 font-bold text-primary hover:bg-white/90 focus-visible:outline-offset-4 md:hidden">{{ action.text }}</UiAction>
      </div>
    </div>
  </section>
</template>
