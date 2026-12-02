<script setup lang="ts">
import type { SeasonBannerProps } from '../model/SeasonBanner.types'

defineProps<SeasonBannerProps>()
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container">
    <div class="relative overflow-hidden rounded-2xl bg-winter px-6 py-8 text-white sm:px-10 sm:py-10 lg:flex lg:min-h-138 lg:items-center lg:px-0 lg:py-12">
      <div class="relative z-10 mx-auto w-full max-w-100 text-center lg:ml-[10%] lg:mr-0">
        <UiHeading as="h2" variant="custom" uppercase class="font-display text-4xl leading-none sm:text-5xl lg:text-6xl">{{ title }}</UiHeading>
        <UiText variant="custom" class="font-display mt-2 text-8xl leading-none sm:text-9xl">{{ year }}</UiText>
        <div class="mt-6 flex flex-wrap justify-center gap-3 lg:mt-10">
          <UiText v-for="detail in details" :key="detail" as="span" variant="custom" class="rounded-2xl border border-white px-5 py-2.5 text-sm font-semibold uppercase sm:text-base">{{ detail }}</UiText>
        </div>
        <UiAction :to="action.link" variant="custom" size="custom" class="mt-6 h-12.5 w-full rounded-full bg-linear-to-t from-winter-light to-white text-lg font-semibold text-winter hover:opacity-90 sm:text-xl lg:mt-14" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
      </div>
      <div class="pointer-events-none absolute inset-0 hidden lg:block">
        <UiSvg name="winter-orbit" class="absolute top-[18%] left-[62%] w-[42%]" />
        <NuxtImg :src="decoration" alt="" class="absolute top-[57%] left-[55%] w-30" />
        <NuxtImg :src="decoration" alt="" class="absolute top-[5%] left-[75%] z-10 w-21" />
        <NuxtImg :src="decoration" alt="" class="absolute top-[7%] left-[72%] w-10" />
        <NuxtImg :src="photos[0]" alt="" class="absolute top-[9%] left-[50%] aspect-square w-[22%] -rotate-12 rounded-full border-2 border-white object-cover" />
        <NuxtImg :src="photos[1]" alt="" class="absolute top-[22%] left-[75%] aspect-square w-[18%] rotate-12 rounded-full border-2 border-white object-cover" />
        <NuxtImg :src="photos[2]" alt="" class="absolute top-[57%] left-[63%] aspect-square w-[17%] rounded-full border-2 border-white object-cover" />
      </div>
    </div>
  </section>
</template>
