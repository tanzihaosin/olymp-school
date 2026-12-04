<script setup lang="ts">
import type { FaqProps } from '../model/Faq.types'
import { faqData } from '../model/Faq.data'

const props = withDefaults(defineProps<Partial<FaqProps>>(), {
  title: faqData.title,
  categories: () => faqData.categories,
})
const active = ref(props.categories[0]?.value ?? '')
const current = computed(() => props.categories.find(category => category.value === active.value))
watch(() => props.categories, (categories) => {
  if (!categories.some(category => category.value === active.value)) active.value = categories[0]?.value ?? ''
})
defineOptions({ name: 'SchoolFaq' })
</script>

<template>
  <section id="faq" class="container overflow-hidden">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <div class="mt-5 space-y-5 md:mt-9 md:space-y-10">
      <UiTabs v-if="categories.length > 1" v-model="active" :items="categories" />
      <ul :key="active" class="max-w-[850px] space-y-[15px]">
        <li v-for="item in current?.items" :key="item.question">
          <UiAccordion :title="item.question"><UiText variant="custom" :html="item.answer" class="whitespace-pre-line [&_a]:text-primary-dark [&_a]:underline" /></UiAccordion>
        </li>
      </ul>
    </div>
  </section>
</template>
