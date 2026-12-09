<script setup lang="ts">
import type { FacesProps } from '../model/Faces.types'
import FacesCard from './FacesCard.vue'

defineProps<FacesProps>()
</script>

<template>
  <section v-if="items.length" class="container space-y-9">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <UiSwiper :slide-labels="items.map(item => item.name)" :options="{ spaceBetween: 24, autoplay: false }">
      <swiper-slide v-for="item in items" :key="item.name" class="h-auto">
        <FacesCard :face="item" :expand-text="expandText" :collapse-text="collapseText" />
      </swiper-slide>
      <template #controls="{ activeIndex, previous, next, isBeginning, isEnd, goTo }">
        <div class="mt-8 flex items-center justify-center gap-8 text-primary">
          <UiAction variant="custom" size="custom" :disabled="isBeginning" class="disabled:text-foreground disabled:opacity-20" @click="previous()">
            <UiSvg name="chevron-right" class="size-6 rotate-180" />
          </UiAction>
          <div class="flex items-center gap-4">
            <UiAction v-for="(item, index) in items" :key="item.name" variant="custom" size="custom" class="size-3" @click="goTo(index)">
              <span class="size-2.5 rounded-full" :class="activeIndex === index ? 'bg-primary' : 'bg-foreground/20'" />
            </UiAction>
          </div>
          <UiAction variant="custom" size="custom" :disabled="isEnd" class="disabled:text-foreground disabled:opacity-20" @click="next()">
            <UiSvg name="chevron-right" class="size-6" />
          </UiAction>
        </div>
      </template>
      <template #fallback><FacesCard :face="items[0]!" :expand-text="expandText" :collapse-text="collapseText" /></template>
    </UiSwiper>
  </section>
</template>
