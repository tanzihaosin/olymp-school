<script setup lang="ts">
import type { GrantsCalendarProps } from '../model/GrantsCalendar.types'

defineProps<GrantsCalendarProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" uppercase class="font-display text-3xl leading-tight font-bold text-primary-dark md:text-4xl">{{ title }}</UiHeading>
    <div class="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
      <div v-for="item in items" :key="item.label" class="flex flex-col items-center gap-2">
        <div class="relative flex w-full items-center justify-center">
          <NuxtImg :src="decoration" alt="" class="absolute inset-0 size-full" />
          <UiText as="span" variant="custom" class="relative my-9 w-4/5 rounded-4xl bg-primary py-3 text-center font-semibold text-white">{{ item.date }}</UiText>
        </div>
        <UiText as="span" variant="custom">{{ item.label }}</UiText>
      </div>
    </div>
  </section>
</template>
