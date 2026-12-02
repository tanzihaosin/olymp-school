<script setup lang="ts">
import { SubjectHero } from '~/widgets/subject-hero'
import { SeasonBanner } from '~/widgets/season-banner'
import { SubjectBenefits } from '~/widgets/subject-benefits'
import { data } from '../model/InformaticsPage.data'
</script>

<template>
  <div class="space-y-24 pt-10 md:space-y-40">
    <SubjectHero v-bind="data.hero" />
    <SeasonBanner v-bind="data.seasonBanner" />
    <SubjectBenefits v-bind="data.benefits" />
  </div>
</template>
