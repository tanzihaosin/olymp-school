<script setup lang="ts">
import { phoneValidityError, type PhoneValidity } from '~/shared/lib/phone-validity'
import type { GrantsTeacherApplicationProps } from '../model/GrantsTeacherApplication.types'

const props = defineProps<GrantsTeacherApplicationProps>()
const form = reactive({ firstName: '', middleName: '', lastName: '', school: '', subject: '', email: '', phone: '', file: null as File | null, consent: false })
const touched = reactive({ firstName: false, middleName: false, lastName: false, school: false, subject: false, email: false, phone: false, file: false, consent: false })
const phoneValidity = ref<PhoneValidity>('empty')
const message = ref('')
const allowedExtensions = ['png', 'jpg', 'jpeg', 'pdf', 'doc', 'docx', 'xlsx']
const maxFileBytes = 5 * 1024 * 1024
const nameError = (value: string) => !value.trim() ? props.requiredMessage : !/^[а-яё\s().,\-]+$/i.test(value.trim()) ? props.invalidNameMessage : ''
const errors = computed(() => ({
  firstName: nameError(form.firstName),
  middleName: nameError(form.middleName),
  lastName: nameError(form.lastName),
  school: form.school.trim() ? '' : props.requiredMessage,
  subject: form.subject.trim() ? '' : props.requiredMessage,
  email: !form.email.trim() ? props.requiredMessage : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? props.invalidEmailMessage : '',
  phone: phoneValidityError(phoneValidity.value),
  file: !form.file ? props.requiredMessage : !allowedExtensions.includes(form.file.name.split('.').pop()?.toLowerCase() ?? '') ? props.invalidFileTypeMessage : form.file.size > maxFileBytes ? props.invalidFileSizeMessage : '',
  consent: form.consent ? '' : props.consentMessage,
}))

function submit() {
  Object.keys(touched).forEach(key => { touched[key as keyof typeof touched] = true })
  message.value = Object.values(errors.value).some(Boolean) ? '' : props.unavailableMessage
}
</script>

<template>
  <section class="relative overflow-hidden bg-primary text-white">
    <NuxtImg :src="image" alt="" class="pointer-events-none absolute bottom-0 left-1/2 w-64 -translate-x-1/2 pt-10 sm:right-0 sm:left-auto sm:translate-x-0 lg:h-full lg:w-auto" />
    <div class="container relative pt-10 pb-64 sm:py-18 lg:pt-24">
      <div class="relative z-10 space-y-5 sm:space-y-8">
        <UiHeading as="h2" variant="custom" class="font-display text-3xl leading-tight font-bold md:text-5xl lg:text-6xl">
          {{ title }}
          <span class="mt-2 block font-sans text-xl leading-tight font-bold md:text-2xl"><template v-for="(line, index) in subtitle" :key="line"><br v-if="index">{{ line }}</template></span>
        </UiHeading>
        <form novalidate class="flex w-full max-w-4xl flex-col gap-5 [&_.text-error]:font-semibold [&_.text-error]:text-white" @submit.prevent="submit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <UiInput v-model="form.firstName" :placeholder="placeholders.firstName" name="firstName" autocomplete="given-name" :error="touched.firstName ? errors.firstName : ''" @blur="touched.firstName = true" />
            <UiInput v-model="form.middleName" :placeholder="placeholders.middleName" name="middleName" autocomplete="additional-name" :error="touched.middleName ? errors.middleName : ''" @blur="touched.middleName = true" />
            <UiInput v-model="form.lastName" :placeholder="placeholders.lastName" name="lastName" autocomplete="family-name" :error="touched.lastName ? errors.lastName : ''" @blur="touched.lastName = true" />
            <UiInput v-model="form.school" :placeholder="placeholders.school" name="school" :error="touched.school ? errors.school : ''" @blur="touched.school = true" />
            <UiInput v-model="form.subject" :placeholder="placeholders.subject" name="subject" :error="touched.subject ? errors.subject : ''" @blur="touched.subject = true" />
            <div class="hidden lg:block" />
            <UiInput v-model="form.email" :placeholder="placeholders.email" type="email" name="email" autocomplete="email" :error="touched.email ? errors.email : ''" @blur="touched.email = true" />
            <UiPhoneInput v-model="form.phone" label="" name="phone" :error="touched.phone && !!errors.phone" :error-message="errors.phone" @blur="touched.phone = true" @validity="phoneValidity = $event" />
          </div>
          <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-baseline">
            <UiFileInput v-model="form.file" name="file" v-bind="file" :error="touched.file ? errors.file : ''" @update:model-value="touched.file = true" />
            <UiCheckbox v-model="form.consent" name="agreement" class="max-w-xs" :error="touched.consent && !!errors.consent" :error-message="errors.consent" @blur="touched.consent = true">
              {{ consentPrefix }} <UiAction :to="privacyUrl" target="_blank" variant="link" size="custom" class="inline! underline">{{ consentLink }}</UiAction>
            </UiCheckbox>
          </div>
          <UiAction type="submit" variant="secondary" class="w-full sm:w-auto sm:self-start">{{ submitText }}</UiAction>
          <UiText v-if="message" variant="custom">{{ message }}</UiText>
        </form>
      </div>
    </div>
  </section>
</template>
