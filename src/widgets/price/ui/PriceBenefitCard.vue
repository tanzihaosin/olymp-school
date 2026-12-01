<script setup lang="ts">
import type { PriceBenefit } from '../model/Price.types'

defineProps<{ benefit: PriceBenefit }>()
</script>

<template>
  <div class="bg-primary-light/20 flex h-full flex-col items-center gap-3 rounded-2xl px-4 py-5 text-center">
    <div class="flex h-8 items-center justify-center"><UiSvg :name="benefit.icon" class="h-8 w-10" /></div>
    <UiHeading as="h3" variant="custom" class="text-base font-bold">{{ benefit.title }}</UiHeading>
    <UiText as="span" variant="custom" class="text-xl font-bold">{{ benefit.discount }}</UiText>
    <UiText variant="custom" class="text-sm">{{ benefit.description }}</UiText>
  </div>
</template>
