<script setup lang="ts">
import type { GrantsSchoolApplicationProps } from '../model/GrantsSchoolApplication.types'

defineProps<GrantsSchoolApplicationProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" uppercase class="font-display text-3xl leading-tight font-bold text-primary-dark md:text-4xl">{{ title }}</UiHeading>
    <div class="mt-9 grid gap-5 md:grid-cols-4 md:gap-11">
      <div class="order-2 flex items-center justify-center md:order-1">
        <NuxtImg :src="image" alt="" class="w-full max-w-48 md:max-w-none" />
      </div>
      <div class="order-1 flex flex-col gap-6 text-xl md:order-2 md:col-span-3">
        <UiText variant="custom" class="max-w-3xl rounded-2xl bg-primary-light p-6">{{ introduction }}</UiText>
        <UiText variant="custom" class="max-w-3xl px-6">{{ description }}</UiText>
        <UiText variant="custom" class="max-w-3xl px-6">{{ documentPrefix }} <UiAction :to="document.link" target="_blank" variant="link" size="custom" class="inline! underline">{{ document.text }}</UiAction></UiText>
      </div>
    </div>
  </section>
</template>
