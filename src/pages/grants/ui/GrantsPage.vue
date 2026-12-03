<script setup lang="ts">
import { GrantsHero } from '~/widgets/grants/hero'
import { GrantsDirections } from '~/widgets/grants/directions'
import { GrantsEligibility } from '~/widgets/grants/eligibility'
import { GrantsMotivationLetter } from '~/widgets/grants/motivation-letter'
import { GrantsSchoolApplication } from '~/widgets/grants/school-application'
import { GrantsTeacherApplication } from '~/widgets/grants/teacher-application'
import { data } from '../model/GrantsPage.data'
</script>

<template>
  <div class="space-y-16">
    <GrantsHero v-bind="data.hero" />
    <GrantsDirections v-bind="data.directions" />
    <GrantsEligibility v-bind="data.eligibility" />
    <GrantsMotivationLetter v-bind="data.motivationLetter" />
    <GrantsSchoolApplication v-bind="data.schoolApplication" />
    <GrantsTeacherApplication v-bind="data.teacherApplication" />
  </div>
</template>
