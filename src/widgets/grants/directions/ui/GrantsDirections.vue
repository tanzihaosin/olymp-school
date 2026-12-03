<script setup lang="ts">
import type { GrantsDirectionsProps } from '../model/GrantsDirections.types'

defineProps<GrantsDirectionsProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" uppercase class="font-display text-3xl leading-tight font-bold text-primary-dark md:text-4xl">{{ title }}</UiHeading>
    <ul class="mt-9 flex flex-wrap gap-2 lg:gap-4">
      <li v-for="item in items" :key="item.link">
        <UiAction :to="item.link" variant="custom" size="custom" class="rounded-4xl bg-primary-light px-4 py-3 text-base font-semibold text-foreground hover:bg-primary hover:text-white lg:px-7 lg:py-5 lg:text-2xl">{{ item.text }}</UiAction>
      </li>
    </ul>
    <div class="mt-9 flex flex-col items-start gap-5 md:flex-row md:items-center xl:gap-24">
      <UiText variant="custom" class="max-w-lg text-xl font-medium">{{ description }}</UiText>
      <UiAction :to="action.link" variant="custom" size="custom" post-icon="arrow-right" icon-class="size-4" class="hidden! rounded-full border border-primary px-10 py-4 font-semibold text-primary hover:bg-primary hover:text-white xl:inline-flex!">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
