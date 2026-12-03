<script setup lang="ts">
import type { SummerSessionsBannerProps } from '../model/SummerSessionsBanner.types'

defineProps<SummerSessionsBannerProps>()
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container mt-10!">
    <div class="grid grid-cols-5 items-stretch overflow-hidden rounded-2xl bg-primary text-white">
      <div class="col-span-5 flex min-w-0 flex-col items-start gap-5 px-5 pt-10 md:col-span-4 lg:px-10">
        <UiHeading as="h2" variant="custom" uppercase class="mb-6 w-full min-w-0 rounded-3xl bg-session-surface px-4 pt-5 pb-3.5 font-display text-2xl leading-none font-bold break-words text-primary-dark max-lg:text-center sm:px-6 sm:text-5xl lg:text-6xl">{{ title }}</UiHeading>
        <div class="grid w-full max-w-xl grid-cols-1 gap-4 lg:ml-6" :class="{ 'sm:grid-cols-2': sessions.length > 1 }">
          <div v-for="session in sessions" :key="session.date" class="relative flex flex-col items-center rounded-2xl bg-linear-to-r from-session-card-start to-session-card-end px-2 py-1.5 text-center font-semibold md:px-5">
            <UiText as="span" variant="custom" class="absolute top-0 left-2 -translate-y-1/3 rounded-full bg-session-surface px-2 py-1 text-primary-accent italic lg:left-0 lg:-translate-x-1/3">{{ session.status }}</UiText>
            <UiText as="span" variant="custom" class="text-sm sm:text-base lg:text-xl">{{ session.date }}</UiText>
            <UiText v-if="session.grade" as="span" variant="custom" class="text-xs sm:text-sm lg:text-base">{{ session.grade }}</UiText>
          </div>
        </div>
        <UiAction :to="action.link" variant="secondary" class="mb-5 w-full max-w-xl text-center text-xl! lg:mb-4 lg:ml-6" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
      </div>
      <div class="relative hidden h-full md:col-span-1 md:block">
        <NuxtImg :src="image" alt="" class="absolute right-4 bottom-10 max-h-5/6 max-w-md" />
      </div>
    </div>
  </section>
</template>
