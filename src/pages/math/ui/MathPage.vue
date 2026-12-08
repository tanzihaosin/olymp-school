<script setup lang="ts">
import { SubjectHero } from '~/widgets/subject-hero'
import { SeasonBanner } from '~/widgets/season-banner'
import { SubjectBenefits } from '~/widgets/subject-benefits'
import { PersonQuote } from '~/widgets/person-quote'
import { SubjectTeachers } from '~/widgets/subject-teachers'
import { StudyProgram } from '~/widgets/study-program'
import { ProfiProgram } from '~/widgets/profi-program'
import { SessionFormat } from '~/widgets/session-format'
import { DailySchedule } from '~/widgets/daily-schedule'
import { Price } from '~/widgets/price'
import { ParticipationSteps } from '~/widgets/participation-steps'
import { Faq } from '~/widgets/faq'
import { Contacts } from '~/widgets/contacts'
import { ContactForm } from '~/widgets/contact-form'
import { SubjectApplication } from '~/widgets/subject-application'
import { data } from '../model/MathPage.data'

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

const applicationOpen = ref(false)
</script>

<template>
  <div class="space-y-24 pt-10 md:space-y-40">
    <SubjectHero v-bind="data.hero" />
    <SeasonBanner v-bind="data.seasonBanner" @action="applicationOpen = true" />
    <SubjectBenefits v-bind="data.benefits" />
    <PersonQuote v-bind="data.expertQuote" />
    <SubjectTeachers v-bind="data.teachers" />
    <StudyProgram v-bind="data.studyProgram" />
    <ProfiProgram v-bind="data.profiProgram" @action="applicationOpen = true" />
    <SessionFormat />
    <DailySchedule v-bind="data.dailySchedule" @action="applicationOpen = true" />
    <Price @action="applicationOpen = true" />
    <ParticipationSteps @action="applicationOpen = true" />
    <Faq />
    <Contacts />
    <ContactForm />
    <SubjectApplication v-model="applicationOpen" v-bind="data.application" />
  </div>
</template>
