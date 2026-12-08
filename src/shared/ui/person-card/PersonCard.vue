<script setup lang="ts">
import type { PersonCardProps } from './PersonCard.types'

withDefaults(defineProps<PersonCardProps>(), {
  background: '/images/subject-benefits/bg.png',
})
</script>

<template>
  <article class="relative overflow-hidden rounded-4xl bg-primary-light">
    <NuxtImg :src="background" alt="" class="pointer-events-none absolute inset-x-0 top-0 w-full" />
    <div class="relative grid gap-8 p-5 md:grid-cols-2 md:p-10 lg:gap-18">
      <NuxtImg :src="image" :alt="name.join(' ')" class="mx-auto w-full max-w-100 md:max-w-125" />
      <div>
        <UiHeading as="h3" variant="custom" class="text-2xl leading-tight font-semibold lg:text-4xl lg:leading-tight"><template v-for="(line, index) in name" :key="line"><br v-if="index" />{{ line }}</template></UiHeading>
        <UiText v-if="role" variant="custom" class="mt-3 text-base font-bold italic">{{ role }}</UiText>
        <UiText v-if="description" variant="custom" class="mt-5">{{ description }}</UiText>
        <ul v-if="achievements?.length" class="mt-5 list-disc space-y-3 pl-4 text-base">
          <li v-for="achievement in achievements" :key="achievement">{{ achievement }}</li>
        </ul>
      </div>
    </div>
  </article>
</template>
