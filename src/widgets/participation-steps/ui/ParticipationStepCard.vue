<script setup lang="ts">
import type { ParticipationStep } from '../model/ParticipationSteps.types'

defineProps<ParticipationStep & { number: number }>()

const cardClasses: Record<ParticipationStep['variant'], string> = {
  first: 'bg-primary text-white',
  second: 'bg-step-two text-white',
  third: 'bg-step-three text-white',
  fourth: 'bg-step-four text-foreground',
  fifth: 'bg-step-five text-foreground',
}
const imageClasses: Record<ParticipationStep['variant'], string> = {
  first: '-bottom-12 right-4 w-54',
  second: 'bottom-0 right-0 w-40',
  third: '-bottom-12 right-0 w-46',
  fourth: 'relative ml-auto -mb-5 w-48 sm:absolute sm:-bottom-5 sm:right-4 sm:w-64',
  fifth: '-bottom-12 right-0 w-52',
}
</script>

<template>
  <article class="relative flex min-h-48 h-full flex-col overflow-hidden rounded-xl p-6 shadow-lg" :class="cardClasses[variant]">
    <div class="relative z-10 flex items-center gap-4">
      <UiText as="span" variant="custom" class="flex size-10 shrink-0 items-center justify-center rounded-full text-lg shadow-md" :class="variant === 'fifth' ? 'bg-primary text-white' : 'bg-white text-winter'">{{ number }}</UiText>
      <UiHeading as="h3" variant="custom" class="text-xl leading-tight">{{ title }}</UiHeading>
    </div>
    <UiText v-if="description" variant="custom" class="relative z-10 mt-4 ml-14 max-w-80 sm:mr-36">{{ description }}</UiText>
    <NuxtImg :src="image" alt="" loading="lazy" class="pointer-events-none object-contain" :class="[variant === 'fourth' ? '' : 'absolute', imageClasses[variant]]" />
  </article>
</template>
