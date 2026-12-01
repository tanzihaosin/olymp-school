<script setup lang="ts">
import type { DirectionItem } from '../model/Directions.types'

defineProps<{ item: DirectionItem, backgroundImage: string, actionText: string }>()
</script>

<template>
  <article class="bg-primary-light relative overflow-hidden rounded-2xl">
    <NuxtPicture :src="backgroundImage" class="absolute bottom-0 left-[40%] w-48" :img-attrs="{ class: 'w-full' }" />
    <div class="relative flex flex-col items-start gap-7 px-5 pt-5 pb-6 min-[800px]:flex-row min-[800px]:items-center min-[800px]:justify-between min-[800px]:px-12 min-[800px]:pt-8 min-[800px]:pb-12">
      <div class="w-full max-w-[710px]">
        <div class="mb-5 flex flex-col-reverse gap-5 min-[580px]:flex-row min-[580px]:items-center min-[580px]:gap-3">
          <UiHeading as="h3" variant="custom" class="text-[28px] leading-tight font-light uppercase min-[580px]:text-[40px] lg:text-5xl">{{ item.title }}</UiHeading>
          <div class="flex flex-wrap gap-2 max-[579px]:justify-end">
            <span v-for="level in item.levels" :key="level" class="border-primary text-primary rounded-lg border px-3 py-1 text-sm">{{ level }}</span>
          </div>
        </div>
        <UiText variant="custom" class="mb-9 text-base leading-snug lg:text-xl">{{ item.description }}</UiText>
        <UiAction :to="item.link" target="_self" variant="secondary" class="w-full min-[580px]:w-fit">{{ actionText }}</UiAction>
      </div>
      <div class="mx-auto w-[150px] shrink-0 text-center min-[800px]:mx-0 lg:w-[171px]">
        <NuxtPicture :src="item.person.image" class="mb-4 block w-full" :img-attrs="{ class: 'w-full' }" />
        <UiText variant="custom">{{ item.person.name }}<br />{{ item.person.role }}</UiText>
      </div>
    </div>
  </article>
</template>
