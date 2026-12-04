<script setup lang="ts">
import type { ParticipationStepsProps } from '../model/ParticipationSteps.types'
import { participationStepsData } from '../model/ParticipationSteps.data'
import ParticipationStepCard from './ParticipationStepCard.vue'

withDefaults(defineProps<Partial<ParticipationStepsProps>>(), {
  title: participationStepsData.title,
  steps: () => participationStepsData.steps,
  action: () => participationStepsData.action,
})
const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <div class="mt-8 grid gap-8 md:mt-16 md:grid-cols-3">
      <ParticipationStepCard v-for="(step, index) in steps" :key="index" v-bind="step" :number="index + 1" :class="step.variant === 'fourth' ? 'md:col-span-2' : ''" />
    </div>
    <div v-if="action" class="mt-12 flex justify-center md:justify-start">
      <UiAction :to="action.link" variant="secondary" @click="!action.link && emit('action')">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
