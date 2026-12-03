<script setup lang="ts">
import type { StudyProgramProps } from '../model/StudyProgram.types'

defineProps<StudyProgramProps>()
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <UiText variant="custom" class="mt-6">{{ description }}</UiText>
    <UiStudyProgram v-bind="program" class="mt-2" />
    <div v-if="action" class="mt-10 flex justify-center md:justify-start">
      <UiAction :to="action.link" variant="secondary" class="max-w-65 text-center" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
