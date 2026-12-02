<script setup lang="ts">
import type { DailyScheduleProps } from '../model/DailySchedule.types'

defineProps<DailyScheduleProps>()
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="text-center text-xl font-semibold">{{ title }}</UiHeading>
    <UiText variant="custom" class="mt-2 text-center">{{ description }}</UiText>
    <div class="mt-6 md:mt-10">
      <NuxtImg :src="mobileImage" alt="" class="mx-auto w-full max-w-80 md:hidden" />
      <NuxtImg :src="image" alt="" class="hidden w-full md:block" />
    </div>
    <div v-if="action" class="mt-10 flex justify-center md:justify-start">
      <UiAction :to="action.link" variant="secondary" class="max-w-65 text-center" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
