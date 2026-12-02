<script setup lang="ts">
import { SubjectHero } from '~/widgets/subject-hero'
import { data } from '../model/InformaticsPage.data'
</script>

<template>
  <SubjectHero v-bind="data.hero" />
</template>
