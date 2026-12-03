<script setup lang="ts">
import type { StudyProgramProps } from './StudyProgram.types'
import StudyProgramSlide from './StudyProgramSlide.vue'

withDefaults(defineProps<StudyProgramProps>(), { columns: 1, slider: false })
</script>

<template>
  <div v-if="slides.length" class="relative">
    <UiSwiper v-if="slider && slides.length > 1" :slide-labels="slides.map(slide => slide.groups.map(group => group.title).join(', '))" :options="{ autoHeight: true, spaceBetween: 24, autoplay: false }">
      <swiper-slide v-for="(slide, index) in slides" :key="index">
        <StudyProgramSlide :groups="slide.groups" :columns="columns" />
      </swiper-slide>
      <template #controls="{ previous, next, isBeginning, isEnd }">
        <div class="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto flex h-12 max-w-80 items-center justify-between px-3">
          <UiAction variant="custom" size="custom" :disabled="isBeginning" class="pointer-events-auto text-primary disabled:opacity-30" @click="previous()">
            <UiSvg name="chevron-right" class="size-6 rotate-180" />
          </UiAction>
          <UiAction variant="custom" size="custom" :disabled="isEnd" class="pointer-events-auto text-primary disabled:opacity-30" @click="next()">
            <UiSvg name="chevron-right" class="size-6" />
          </UiAction>
        </div>
      </template>
      <template #fallback><StudyProgramSlide :groups="slides[0]!.groups" :columns="columns" /></template>
    </UiSwiper>
    <div v-else class="space-y-6">
      <StudyProgramSlide v-for="(slide, index) in slides" :key="index" :groups="slide.groups" :columns="columns" />
    </div>
  </div>
</template>
