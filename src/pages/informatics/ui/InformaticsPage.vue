<script setup lang="ts">
import { SubjectHero } from '~/widgets/subject-hero'
import { SeasonBanner } from '~/widgets/season-banner'
import { SubjectBenefits } from '~/widgets/subject-benefits'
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
import { data } from '../model/InformaticsPage.data'

const applicationOpen = ref(false)
</script>

<template>
  <div class="space-y-24 pt-10 md:space-y-40">
    <SubjectHero v-bind="data.hero" />
    <SeasonBanner v-bind="data.seasonBanner" @action="applicationOpen = true" />
    <SubjectBenefits v-bind="data.benefits" />
    <StudyProgram v-bind="data.studyProgram" />
    <ProfiProgram v-bind="data.profiProgram" @action="applicationOpen = true" />
    <SessionFormat v-bind="data.sessionFormat" />
    <DailySchedule v-bind="data.dailySchedule" @action="applicationOpen = true" />
    <Price v-bind="data.price" @action="applicationOpen = true" />
    <ParticipationSteps v-bind="data.participationSteps" @action="applicationOpen = true" />
    <Faq />
    <Contacts />
    <ContactForm />
    <SubjectApplication v-model="applicationOpen" v-bind="data.application" />
  </div>
</template>
