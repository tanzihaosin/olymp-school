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
    <div v-if="prerequisites" class="mt-10 max-w-3xl">
      <UiHeading as="h3" variant="custom" class="text-xl font-bold">{{ prerequisites.title }}</UiHeading>
      <div v-for="group in prerequisites.groups" :key="group.title" class="mt-3">
        <UiText variant="custom" class="mb-1 text-lg leading-5 font-bold text-primary">{{ group.title }}</UiText>
        <ul class="list-disc pl-5">
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
    <div v-if="action" class="mt-10 flex justify-center md:justify-start">
      <UiAction :to="action.link" variant="secondary" class="max-w-65 text-center" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
