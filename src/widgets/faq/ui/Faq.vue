<script setup lang="ts">
import type { FaqProps } from '../model/Faq.types'

const props = defineProps<FaqProps>()
const active = ref(props.categories[0]?.value ?? '')
const current = computed(() => props.categories.find(category => category.value === active.value))
</script>

<template>
  <section id="faq" class="container overflow-hidden py-12 md:py-20">
    <UiHeading as="h2" variant="custom" class="font-display text-primary-dark text-4xl leading-none font-bold uppercase md:text-6xl">{{ title }}</UiHeading>
    <div class="mt-5 space-y-5 md:mt-9 md:space-y-10">
      <UiTabs v-model="active" :items="categories" />
      <ul :key="active" class="max-w-[850px] space-y-[15px]">
        <li v-for="item in current?.items" :key="item.question">
          <UiAccordion :title="item.question"><UiText variant="custom" :html="item.answer" class="whitespace-pre-line [&_a]:text-primary-dark [&_a]:underline" /></UiAccordion>
        </li>
      </ul>
    </div>
  </section>
</template>
