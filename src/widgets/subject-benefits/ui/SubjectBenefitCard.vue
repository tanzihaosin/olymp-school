<script setup lang="ts">
import type { SubjectBenefit } from '../model/SubjectBenefits.types'

defineProps<SubjectBenefit>()
</script>

<template>
  <article class="relative flex min-h-60 flex-col gap-6 overflow-hidden rounded-4xl bg-primary-light px-7 pt-8">
    <div class="flex flex-col gap-6">
      <UiHeading as="h3" variant="custom" class="text-xl font-semibold sm:text-base lg:text-xl">{{ title }}</UiHeading>
      <UiText v-if="description" variant="custom" class="text-base sm:text-sm lg:text-base">{{ description }}</UiText>
    </div>
    <NuxtImg
      :src="image"
      alt=""
      class="w-full"
      :class="imagePlacement === 'corner' ? 'ml-auto max-w-58 sm:hidden lg:absolute lg:right-0 lg:bottom-0 lg:block' : 'mx-auto max-w-80'"
    />
  </article>
</template>
