<script setup lang="ts">
import type { HeroSectionProps } from '../model/HeroSection.types'

defineProps<HeroSectionProps>()
const baseURL = useRuntimeConfig().app.baseURL
const image = (name: string) => `${baseURL}images/hero/${name}`
</script>

<template>
  <section class="hero relative overflow-hidden rounded-b-3xl bg-primary text-white">
    <NuxtPicture :src="image('main.png')" alt="" aria-hidden="true" class="absolute inset-0 hidden min-[850px]:block" :img-attrs="{ class: 'size-full object-cover object-top' }" />
    <NuxtPicture :src="image('main_medium.png')" alt="" aria-hidden="true" class="absolute inset-0 hidden min-[680px]:block min-[850px]:hidden" :img-attrs="{ class: 'size-full object-cover object-top' }" />
    <NuxtPicture :src="image('main_mob.png')" alt="" aria-hidden="true" class="absolute inset-0 min-[680px]:hidden" :img-attrs="{ class: 'size-full object-cover object-top' }" />
    <div class="container relative py-10 md:pt-8 md:pb-20">
      <div class="mb-10 flex items-center gap-3 text-sm font-semibold md:mb-14 md:text-base">
        <UiText as="span" variant="custom">При поддержке</UiText>
        <NuxtPicture :src="image('sber.png')" alt="Сбер" class="w-24 md:w-40" :img-attrs="{ class: 'w-full' }" />
      </div>
      <div class="flex flex-wrap items-start gap-x-5 gap-y-3">
        <UiHeading as="h1" variant="custom" uppercase class="text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.05] font-black">
          {{ title }}<br />{{ subtitle }}
        </UiHeading>
        <UiText variant="custom" class="max-w-40 pt-1 text-sm leading-tight font-semibold md:text-base">{{ season }}</UiText>
      </div>
      <div class="mt-8 grid gap-10 md:mt-12 md:grid-cols-2 md:items-start md:gap-x-6 md:gap-y-7">
        <UiText variant="custom" class="max-w-md text-lg font-bold md:text-2xl">{{ description }}</UiText>
        <ul class="flex flex-col items-end gap-4 md:col-start-2 md:row-span-2 md:row-start-1 md:gap-6">
          <li v-for="(benefit, index) in benefits" :key="benefit" class="flex items-center gap-3" :class="{ 'md:mr-0': index === 0, 'md:mr-10': index === 1, 'md:mr-20': index === 2 }">
            <UiSvg :name="`hero-arrow${index + 1}`" class="size-8 shrink-0 md:size-12" />
            <UiText as="span" variant="custom" class="bg-primary px-5 py-3 text-base font-bold md:px-8 md:text-xl">{{ benefit }}</UiText>
          </li>
        </ul>
        <UiAction :to="action.link" variant="secondary" class="w-full md:w-fit md:self-start">{{ action.text }}</UiAction>
      </div>
    </div>
  </section>
</template>
