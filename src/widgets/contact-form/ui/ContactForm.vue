<script setup lang="ts">
import { phoneValidityError, type PhoneValidity } from '~/shared/lib/phone-validity'
import { emailValidityError } from '~/shared/lib/email-validity'
import type { ContactFormProps } from '../model/ContactForm.types'
import { contactFormData } from '../model/ContactForm.data'

const props = withDefaults(defineProps<ContactFormProps>(), {
  title: contactFormData.title,
  image: contactFormData.image,
  privacyUrl: contactFormData.privacyUrl,
  submissionSucceeded: false,
  placeholders: () => contactFormData.placeholders,
  consentPrefix: contactFormData.consentPrefix,
  consentLink: contactFormData.consentLink,
  submit: contactFormData.submit,
  unavailable: contactFormData.unavailable,
  success: contactFormData.success,
  required: contactFormData.required,
  invalidEmail: contactFormData.invalidEmail,
  consentError: contactFormData.consentError,
})

const form = reactive({ name: '', phone: '', email: '', question: '', consent: false })
const touched = reactive({
  name: false,
  phone: false,
  email: false,
  question: false,
  consent: false,
})
const phoneValidity = ref<PhoneValidity>('empty')
const message = ref('')
const errors = computed(() => ({
  name: !form.name.trim() ? props.required : '',
  phone: phoneValidityError(phoneValidity.value),
  email: emailValidityError(form.email, props.required, props.invalidEmail),
  question: !form.question.trim() ? props.required : '',
  consent: !form.consent ? props.consentError : '',
}))

function handleSubmit() {
  message.value = ''
  Object.assign(touched, { name: true, phone: true, email: true, question: true, consent: true })
  if (Object.values(errors.value).some(Boolean)) return
  message.value = props.unavailable
}
</script>

<template>
  <section id="form" class="bg-primary relative overflow-hidden rounded-t-3xl text-white">
    <div class="relative container pt-10 pb-[270px] sm:py-18 lg:pt-[90px]">
      <div class="relative z-10 space-y-5 sm:space-y-8">
        <UiHeading
          as="h2"
          variant="custom"
          class="max-w-[674px] text-3xl leading-tight font-bold md:text-4xl"
          >{{ title }}</UiHeading
        >
        <form
          v-if="!submissionSucceeded"
          novalidate
          class="flex flex-col gap-4 sm:max-w-[55.6%] [&_.text-error]:font-semibold [&_.text-error]:text-white"
          @submit.prevent="handleSubmit"
        >
          <div class="grid grid-cols-1 gap-4 min-[850px]:grid-cols-[239px_1fr] md:grid-cols-2">
            <UiInput
              v-model="form.name"
              :placeholder="placeholders.name"
              name="firstName"
              autocomplete="given-name"
              :error="touched.name ? errors.name : ''"
              @blur="touched.name = true"
            />
            <UiPhoneInput
              v-model="form.phone"
              label=""
              name="tel"
              :error="touched.phone && !!errors.phone"
              :error-message="errors.phone"
              @blur="touched.phone = true"
              @validity="phoneValidity = $event"
            />
            <UiInput
              v-model="form.email"
              :placeholder="placeholders.email"
              type="email"
              name="email"
              autocomplete="email"
              :error="touched.email ? errors.email : ''"
              @blur="touched.email = true"
            />
            <UiTextarea
              v-model="form.question"
              :placeholder="placeholders.question"
              name="question"
              :error="touched.question ? errors.question : ''"
              @blur="touched.question = true"
            />
          </div>
          <UiCheckbox
            v-model="form.consent"
            name="agreement"
            :error="touched.consent && !!errors.consent"
            :error-message="errors.consent"
            @blur="touched.consent = true"
          >
            {{ consentPrefix }}
            <UiAction
              :to="privacyUrl"
              target="_blank"
              variant="link"
              size="custom"
              class="hover:text-primary-light inline! underline transition-colors"
              >{{ consentLink }}</UiAction
            >
          </UiCheckbox>
          <UiAction type="submit" variant="secondary" class="self-start max-[500px]:w-full">{{
            submit
          }}</UiAction>
          <UiText v-if="message" variant="custom">{{ message }}</UiText>
        </form>
        <UiHeading v-else as="h3" variant="custom" class="text-2xl font-bold">{{
          success
        }}</UiHeading>
      </div>
      <NuxtPicture
        :src="image"
        class="pointer-events-none absolute right-0 bottom-0 block h-[80%] w-auto pt-10 max-[1000px]:h-auto max-[1000px]:max-w-[260px] max-sm:right-auto max-sm:left-1/2 max-sm:-translate-x-1/2"
        :img-attrs="{ class: 'h-full w-auto max-[1000px]:h-auto max-[1000px]:w-full' }"
      />
    </div>
  </section>
</template>
