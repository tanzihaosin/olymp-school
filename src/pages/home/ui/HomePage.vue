<script setup lang="ts">
import { HeroSection } from '~/widgets/home/hero-section'
import { Stories } from '~/widgets/home/stories'
import { PersonQuote } from '~/widgets/person-quote'
import { AboutSchool } from '~/widgets/home/about-school'
import { SchoolStatistics } from '~/widgets/home/school-statistics'
import { Atmosphere } from '~/widgets/home/atmosphere'
import { Faces } from '~/widgets/home/faces'
import { Directions } from '~/widgets/home/directions'
import { SessionDates } from '~/widgets/home/session-dates'
import { SessionFormat } from '~/widgets/session-format'
import { Price } from '~/widgets/price'
import { Faq } from '~/widgets/faq'
import { Contacts } from '~/widgets/contacts'
import { ContactForm } from '~/widgets/contact-form'
import { data } from '../model/HomePage.data'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const ogImage = siteUrl ? new URL('images/hero/main.png', siteUrl.endsWith('/') ? siteUrl : siteUrl + '/').href : undefined

useSeoMeta({
  title: data.seo.title,
  description: data.seo.description,
  ogTitle: data.seo.title,
  ogDescription: data.seo.description,
  ogSiteName: 'Олимпиадные школы МФТИ',
  ogLocale: 'ru_RU',
  ogType: 'website',
  ogUrl: siteUrl || undefined,
  ogImage,
  twitterCard: ogImage ? 'summary_large_image' : 'summary',
})

if (siteUrl) useHead({ link: [{ rel: 'canonical', href: siteUrl }] })
</script>

<template>
  <div class="space-y-24 md:space-y-40">
    <div>
      <UiMarquee class="bg-blue py-3 text-white" :speed="10">
        <span v-for="text in data.marquee" :key="text" class="font-semibold whitespace-nowrap">
          {{ text }}
        </span>
      </UiMarquee>
      <HeroSection v-bind="data.hero" />
      <div class="relative mt-6 md:-mt-40">
        <Stories v-bind="data.stories" />
      </div>
    </div>
    <PersonQuote v-bind="data.founderQuote" />
    <AboutSchool v-bind="data.aboutSchool" />
    <SchoolStatistics v-bind="data.schoolStatistics" />
    <PersonQuote v-bind="data.expertQuote" />
    <Atmosphere v-bind="data.atmosphere" />
    <Faces v-bind="data.faces" />
    <Directions v-bind="data.directions" />
    <SessionDates v-bind="data.sessionDates" />
    <SessionFormat v-bind="data.sessionFormat" />
    <Price v-bind="data.price" />
    <Faq />
    <Contacts />
    <ContactForm />
  </div>
</template>
