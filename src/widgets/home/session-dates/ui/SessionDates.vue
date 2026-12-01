<script setup lang="ts">
import type { SessionDatesProps } from '../model/SessionDates.types'

defineProps<SessionDatesProps>()
</script>

<template>
  <section class="container overflow-hidden py-12 md:py-20">
    <UiHeading as="h2" variant="custom" class="font-display text-primary-dark text-4xl leading-none font-bold uppercase md:text-6xl">{{ title }}</UiHeading>
    <div class="bg-primary-light mt-6 flex flex-col overflow-hidden rounded-2xl md:flex-row">
      <div class="bg-primary flex w-full shrink-0 flex-col items-center justify-center rounded-2xl px-6 py-10 text-white md:w-[42%]">
        <UiText variant="custom" class="font-sans mb-3 text-center text-[32px] leading-none font-semibold lg:text-5xl">{{ date }}</UiText>
        <UiText as="span" variant="custom" class="text-foreground rounded-lg bg-white px-5 py-2 text-[13px] font-medium">{{ location }}</UiText>
      </div>
      <div class="flex-1 space-y-5 px-6 py-8 text-lg sm:pl-9 lg:text-xl/relaxed">
        <UiHeading as="h3" variant="custom" class="text-primary font-bold">{{ noticeTitle }}</UiHeading>
        <UiText v-for="paragraph in paragraphs" :key="paragraph" variant="custom">{{ paragraph }}</UiText>
      </div>
    </div>
  </section>
</template>
