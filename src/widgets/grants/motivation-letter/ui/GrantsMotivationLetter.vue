<script setup lang="ts">
import type { GrantsMotivationLetterProps } from '../model/GrantsMotivationLetter.types'

const props = defineProps<GrantsMotivationLetterProps>()
const openItems = ref(props.items.map(() => false))
</script>

<template>
  <section class="container space-y-9">
    <div class="space-y-4">
      <UiHeading as="h3" variant="custom" class="text-xl font-extrabold text-primary">{{ title }}</UiHeading>
      <UiText variant="custom" class="max-w-4xl text-xl">{{ description }}</UiText>
    </div>
    <div class="grid items-end gap-6 lg:grid-cols-2">
      <ul class="space-y-4">
        <li v-for="(item, index) in items" :key="item.title">
          <UiAccordion v-model="openItems[index]" :title="item.title">
            <UiText variant="custom">{{ item.text }}</UiText>
          </UiAccordion>
        </li>
      </ul>
      <NuxtImg :src="image" alt="" class="w-full max-w-md lg:ml-auto" />
    </div>
    <div class="flex flex-col items-start gap-4">
      <UiHeading as="h3" variant="custom" class="text-xl font-extrabold text-primary">{{ achievements.title }}</UiHeading>
      <UiText variant="custom" class="max-w-4xl text-xl">{{ achievements.description }}</UiText>
      <UiAction :to="action.link" variant="secondary" class="w-full text-center sm:w-auto">{{ action.text }}</UiAction>
    </div>
  </section>
</template>
