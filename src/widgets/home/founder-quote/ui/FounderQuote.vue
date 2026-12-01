<script setup lang="ts">
import type { FounderQuoteProps } from '../model/FounderQuote.types'

defineProps<FounderQuoteProps>()
const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <section class="container py-10 md:py-16">
    <div
      class="bg-primary relative flex min-h-[336px] items-center justify-between overflow-hidden rounded-3xl pt-11 pr-5 pl-[72px] text-white max-[1100px]:pl-10 max-[880px]:flex-col max-[880px]:items-start max-[880px]:pt-22 max-[660px]:px-5"
    >
      <UiSvg name="quote" class="absolute top-2 left-4 h-[42px] w-[60px] text-white/20" />
      <UiText
        as="blockquote"
        variant="custom"
        class="relative z-10 max-w-[500px] pb-11 text-2xl font-medium max-[1100px]:max-w-[400px] max-[1100px]:text-xl max-[950px]:max-w-[350px]"
      >
        {{ quote }}
      </UiText>
      <div
        class="relative w-full max-w-[250px] self-end max-[950px]:max-w-[220px] max-[880px]:absolute max-[880px]:right-0 max-[880px]:bottom-0 max-[880px]:max-w-[260px] max-[525px]:-right-12 max-[525px]:max-w-[220px]"
      >
        <NuxtPicture
          :src="`${baseURL}${image}`"
          :alt="name"
          class="absolute right-0 bottom-0 w-full"
          :img-attrs="{ class: 'w-full' }"
        />
      </div>
      <div class="relative z-10 w-full max-w-[220px] pb-11 max-[880px]:max-w-[350px]">
        <UiHeading as="h2" variant="custom" class="text-xl font-bold max-[660px]:max-w-[150px]">{{
          name
        }}</UiHeading>
        <UiText
          variant="custom"
          class="mt-3 text-sm font-normal max-[660px]:max-w-[190px] max-[660px]:pb-12"
          >{{ description }}</UiText
        >
      </div>
    </div>
  </section>
</template>
