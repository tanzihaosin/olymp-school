<script setup lang="ts">
import { phoneValidityError, type PhoneValidity } from '~/shared/lib/phone-validity'
import { emailValidityError } from '~/shared/lib/email-validity'
import type { SubjectApplicationProps } from '../model/SubjectApplication.types'

const props = defineProps<SubjectApplicationProps>()
const open = defineModel<boolean>({ default: false })
const form = reactive({
  lastName: '',
  firstName: '',
  email: '',
  phone: '',
  session: props.sessionOptions[0]?.value ?? '',
  subject: props.subjectOptions[0]?.value ?? '',
  grade: '',
  consent: false,
})
const touched = reactive({
  lastName: false,
  firstName: false,
  email: false,
  phone: false,
  session: false,
  subject: false,
  grade: false,
  consent: false,
})
const phoneValidity = ref<PhoneValidity>('empty')
const message = ref('')
const errors = computed(() => ({
  lastName: form.lastName.trim() ? '' : props.requiredMessage,
  firstName: form.firstName.trim() ? '' : props.requiredMessage,
  email: emailValidityError(form.email, props.requiredMessage, props.emailError),
  phone: phoneValidityError(phoneValidity.value),
  session: form.session ? '' : props.requiredMessage,
  subject: form.subject ? '' : props.requiredMessage,
  grade: form.grade ? '' : props.requiredMessage,
  consent: form.consent ? '' : props.consentError,
}))

function submit() {
  Object.assign(touched, {
    lastName: true,
    firstName: true,
    email: true,
    phone: true,
    session: true,
    subject: true,
    grade: true,
    consent: true,
  })
  message.value = ''
  if (Object.values(errors.value).some(Boolean)) return
  message.value = props.unavailableMessage
}
</script>

<template>
  <UiModal v-model="open" appearance="bare" size="full">
    <div class="relative my-12">
      <UiAction
        type="button"
        variant="custom"
        size="custom"
        icon="close"
        icon-class="size-6"
        class="absolute -top-10 right-0 text-white"
        @click="open = false"
      />
      <form
        novalidate
        class="bg-primary space-y-4 rounded-2xl p-5 text-white sm:p-10 [&_.text-error]:font-semibold [&_.text-error]:text-white"
        @submit.prevent="submit"
      >
        <UiInput
          v-model="form.lastName"
          :placeholder="lastNamePlaceholder"
          name="lastName"
          autocomplete="family-name"
          :error="touched.lastName ? errors.lastName : ''"
          @blur="touched.lastName = true"
        />
        <UiInput
          v-model="form.firstName"
          :placeholder="firstNamePlaceholder"
          name="firstName"
          autocomplete="given-name"
          :error="touched.firstName ? errors.firstName : ''"
          @blur="touched.firstName = true"
        />
        <UiInput
          v-model="form.email"
          :placeholder="emailPlaceholder"
          type="email"
          name="email"
          autocomplete="email"
          :error="touched.email ? errors.email : ''"
          @blur="touched.email = true"
        />
        <UiPhoneInput
          v-model="form.phone"
          label=""
          name="phone"
          :error="touched.phone && !!errors.phone"
          :error-message="errors.phone"
          @blur="touched.phone = true"
          @validity="phoneValidity = $event"
        />
        <UiSelect
          v-model="form.session"
          name="session"
          :options="sessionOptions"
          :error="touched.session ? errors.session : ''"
          @blur="touched.session = true"
        />
        <UiSelect
          v-model="form.subject"
          name="subject"
          :options="subjectOptions"
          :error="touched.subject ? errors.subject : ''"
          @blur="touched.subject = true"
        />
        <UiSelect
          v-model="form.grade"
          name="grade"
          :placeholder="gradePlaceholder"
          :options="gradeOptions"
          :error="touched.grade ? errors.grade : ''"
          @blur="touched.grade = true"
        />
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
            class="inline! underline"
            >{{ consentLink }}</UiAction
          >
        </UiCheckbox>
        <UiAction
          type="submit"
          variant="custom"
          size="custom"
          class="text-foreground hover:bg-primary-light h-14 w-full rounded-lg bg-white text-xl"
          >{{ submitText }}</UiAction
        >
        <UiText v-if="message" variant="custom">{{ message }}</UiText>
      </form>
    </div>
  </UiModal>
</template>
