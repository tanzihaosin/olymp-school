<script setup lang="ts">
import type { AtmosphereProps } from '../model/Atmosphere.types'

defineProps<AtmosphereProps>()
</script>

<template>
  <section class="overflow-hidden bg-primary-light py-10 md:py-20">
    <div class="container">
      <UiHeading as="h2" variant="custom" class="font-display text-primary-dark text-4xl leading-none font-bold uppercase md:text-6xl">{{ title }}</UiHeading>
      <div class="mt-9 flex flex-col gap-6">
        <div v-for="(row, index) in rows" :key="row.image" class="grid items-stretch gap-5 md:grid-cols-3 md:gap-10">
          <div class="relative md:col-span-2" :class="index % 2 === 0 ? 'md:order-2' : ''">
            <NuxtPicture :src="row.image" class="relative z-10 block w-full" :img-attrs="{ class: 'w-full' }" />
            <NuxtPicture :src="ring" class="pointer-events-none absolute w-full" :class="index % 2 === 0 ? '-top-[15%] left-[2%] z-20 scale-[1.1]' : '-bottom-[18%] -left-[5%] z-0 md:scale-[1.4]'" :img-attrs="{ class: 'w-full' }" />
          </div>
          <ul class="relative z-20 flex flex-col justify-around gap-3 text-sm md:gap-0 md:text-xl" :class="index % 2 === 0 ? 'md:order-1' : ''">
            <li v-for="item in row.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
