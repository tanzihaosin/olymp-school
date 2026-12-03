<script setup lang="ts">
import type { GrantsEligibilityProps } from '../model/GrantsEligibility.types'

defineProps<GrantsEligibilityProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" uppercase class="font-display text-3xl leading-tight font-bold text-primary-dark md:text-4xl">{{ title }}</UiHeading>
    <div class="mt-9 flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-24">
      <UiText variant="custom" class="w-full rounded-2xl bg-primary px-8 py-8 text-center text-xl font-bold text-white lg:w-5/12 lg:shrink-0 lg:px-14">
        {{ audience }}<br />{{ grade }}
      </UiText>
      <div class="flex flex-col gap-4">
        <div v-for="item in coverage" :key="item.percentage" class="flex items-center gap-3 sm:gap-5">
          <UiText as="span" variant="custom" class="w-24 shrink-0 font-display text-3xl font-bold text-primary-dark sm:w-28 sm:text-4xl">{{ item.percentage }}</UiText>
          <UiText variant="custom" class="text-xl font-medium">{{ item.description }}</UiText>
        </div>
      </div>
    </div>
  </section>
</template>
