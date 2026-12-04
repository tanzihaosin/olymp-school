<script setup lang="ts">
import { GrantsHero } from '~/widgets/grants/hero'
import { GrantsDirections } from '~/widgets/grants/directions'
import { GrantsEligibility } from '~/widgets/grants/eligibility'
import { GrantsMotivationLetter } from '~/widgets/grants/motivation-letter'
import { GrantsSchoolApplication } from '~/widgets/grants/school-application'
import { GrantsTeacherApplication } from '~/widgets/grants/teacher-application'
import { GrantsCalendar } from '~/widgets/grants/calendar'
import { Faq } from '~/widgets/faq'
import { ContactForm } from '~/widgets/contact-form'
import { data } from '../model/GrantsPage.data'

useSeoMeta({
  title: `${data.hero.title} — Олимпиадные школы МФТИ`,
  description: data.hero.description,
  ogTitle: `${data.hero.title} — Олимпиадные школы МФТИ`,
  ogDescription: data.hero.description,
  ogSiteName: 'Олимпиадные школы МФТИ',
  ogLocale: 'ru_RU',
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <div class="space-y-16">
    <GrantsHero v-bind="data.hero" />
    <GrantsDirections v-bind="data.directions" />
    <GrantsEligibility v-bind="data.eligibility" />
    <GrantsMotivationLetter v-bind="data.motivationLetter" />
    <GrantsSchoolApplication v-bind="data.schoolApplication" />
    <GrantsTeacherApplication v-bind="data.teacherApplication" />
    <GrantsCalendar v-bind="data.calendar" />
    <Faq v-bind="data.faq" />
    <ContactForm />
  </div>
</template>
