<script setup lang="ts">
import { contactsData } from '../model/Contacts.data'
import type { ContactsProps } from '../model/Contacts.types'
import ContactsMap from './ContactsMap.vue'

withDefaults(defineProps<Partial<ContactsProps>>(), {
  title: contactsData.title,
  phone: () => contactsData.phone,
  email: () => contactsData.email,
  address: contactsData.address,
  socialLinks: () => contactsData.socialLinks,
  map: () => contactsData.map,
  reviewsUrl: contactsData.reviewsUrl,
})
defineOptions({ name: 'SchoolContacts' })
</script>

<template>
  <section class="container overflow-hidden">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <div class="mt-9 grid max-w-[730px] grid-cols-1 gap-8 min-[550px]:grid-cols-2">
      <div class="flex flex-col gap-2">
        <UiAction :to="phone.link" target="_self" variant="custom" size="custom" class="w-fit text-xl leading-tight md:text-2xl">{{ phone.text }}</UiAction>
        <UiText variant="custom" class="text-base">{{ phone.hours }}</UiText>
      </div>
      <UiAction :to="email.link" target="_self" variant="custom" size="custom" class="text-primary-dark w-fit self-start text-xl min-[550px]:text-xl md:text-2xl">{{ email.text }}</UiAction>
      <UiText variant="custom" class="max-w-[297px] text-sm md:text-base">{{ address }}</UiText>
      <div class="flex flex-col gap-6 min-[550px]:flex-row">
        <UiAction v-for="social in socialLinks" :key="social.link" :to="social.link" variant="custom" size="custom" class="w-fit justify-start gap-2 hover:underline sm:gap-3">
          <UiSvg :name="social.icon" class="text-primary size-9 shrink-0" />
          <span class="text-sm leading-5 whitespace-nowrap min-[550px]:hidden min-[769px]:inline md:text-base"><template v-for="(line, index) in social.label" :key="line"><br v-if="index" />{{ line }}</template></span>
        </UiAction>
      </div>
    </div>
    <ContactsMap :map="map" :reviews-url="reviewsUrl" />
  </section>
</template>
