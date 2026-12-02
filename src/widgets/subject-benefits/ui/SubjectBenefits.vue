<script setup lang="ts">
import type { SubjectBenefitsProps } from '../model/SubjectBenefits.types'
import SubjectBenefitCard from './SubjectBenefitCard.vue'
import SubjectMentorCard from './SubjectMentorCard.vue'

defineProps<SubjectBenefitsProps>()
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">
      <template v-for="(line, index) in title" :key="line"><br v-if="index" />{{ line }}</template>
    </UiHeading>
    <div class="mt-8 grid gap-7 sm:grid-cols-3 md:mt-16">
      <SubjectBenefitCard v-for="item in items" :key="item.title" v-bind="item" />
    </div>
    <SubjectMentorCard v-if="mentor" v-bind="mentor" class="mt-10" />
  </section>
</template>
