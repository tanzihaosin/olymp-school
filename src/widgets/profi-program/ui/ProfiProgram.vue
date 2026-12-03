<script setup lang="ts">
import type { ProfiProgramProps } from '../model/ProfiProgram.types'

defineProps<ProfiProgramProps>()
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      <div class="max-w-2xl space-y-4 lg:col-span-2">
        <UiText v-for="(paragraph, index) in paragraphs" :key="index" variant="custom">{{ paragraph }}</UiText>
      </div>
      <div class="flex flex-col items-center gap-3">
        <div class="relative flex min-h-24 w-full items-center rounded-2xl bg-linear-to-r from-profi-start to-profi-end py-6 pr-6 pl-25 text-base font-bold text-white">
          <NuxtImg :src="notice.image" alt="" class="absolute top-8 left-3 w-15" />
          <UiText variant="custom">{{ notice.text }}</UiText>
        </div>
        <UiAction :to="notice.action.link" variant="custom" size="custom" class="rounded-2xl bg-profi-account px-3 py-2 text-white hover:opacity-90">{{ notice.action.text }}</UiAction>
      </div>
    </div>
    <UiStudyProgram v-bind="program" class="mt-10" />
    <UiText v-if="note" variant="custom" class="mt-4 rounded-b-2xl bg-primary-light px-3 py-3.5 text-center font-medium">{{ note }}</UiText>
    <div v-if="action" class="mt-10 flex justify-center md:justify-start">
      <UiAction :to="action.link" variant="secondary" class="max-w-65 text-center" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
