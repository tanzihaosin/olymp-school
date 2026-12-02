<script setup lang="ts">
import { SubjectHero } from '~/widgets/subject-hero'
import { SeasonBanner } from '~/widgets/season-banner'
import { SubjectBenefits } from '~/widgets/subject-benefits'
import { StudyProgram } from '~/widgets/study-program'
import { SessionFormat } from '~/widgets/session-format'
import { DailySchedule } from '~/widgets/daily-schedule'
import { Price } from '~/widgets/price'
import { ParticipationSteps } from '~/widgets/participation-steps'
import { Faq } from '~/widgets/faq'
import { Contacts } from '~/widgets/contacts'
import { ContactForm } from '~/widgets/contact-form'
import { data } from '../model/InformaticsPage.data'
</script>

<template>
  <div class="space-y-24 pt-10 md:space-y-40">
    <SubjectHero v-bind="data.hero" />
    <SeasonBanner v-bind="data.seasonBanner" />
    <SubjectBenefits v-bind="data.benefits" />
    <StudyProgram v-bind="data.studyProgram" />
    <SessionFormat v-bind="data.sessionFormat" />
    <DailySchedule v-bind="data.dailySchedule" />
    <Price v-bind="data.price" />
    <ParticipationSteps v-bind="data.participationSteps" />
    <Faq />
    <Contacts />
    <ContactForm />
  </div>
</template>
