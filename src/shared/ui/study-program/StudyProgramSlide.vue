<script setup lang="ts">
import type { StudyProgramGroup } from './StudyProgram.types'

defineProps<{ groups: StudyProgramGroup[], columns: 1 | 3 }>()
</script>

<template>
  <div class="grid grid-cols-1 gap-y-6" :class="groups.length === 2 ? 'sm:grid-cols-2' : groups.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : groups.length > 3 ? 'sm:grid-cols-2 lg:grid-cols-4' : ''">
    <div v-for="(group, index) in groups" :key="index" class="min-w-0">
      <div class="rounded-t-2xl border border-primary px-4 py-3 text-center font-semibold">{{ group.title }}</div>
      <ul class="mt-5 space-y-3 px-5 sm:px-7" :class="columns === 3 && groups.length === 1 ? 'sm:columns-2 lg:columns-3 sm:gap-x-10' : ''">
        <li v-for="(topic, topicIndex) in group.topics" :key="topicIndex" class="break-inside-avoid border-b border-primary py-2 text-base leading-5 font-semibold">{{ topic }}</li>
      </ul>
    </div>
  </div>
</template>
