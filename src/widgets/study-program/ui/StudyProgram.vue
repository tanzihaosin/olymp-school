<script setup lang="ts">
import type { StudyProgramProps } from '../model/StudyProgram.types'

defineProps<StudyProgramProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <UiText variant="custom" class="mt-6">{{ description }}</UiText>
    <UiStudyProgram v-bind="program" class="mt-2" />
  </section>
</template>
