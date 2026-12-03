<script setup lang="ts">
import type { FileInputProps } from './FileInput.types'

defineProps<FileInputProps>()
const file = defineModel<File | null>({ default: null })
const input = ref<HTMLInputElement | null>(null)

function selectFile(event: Event) {
  file.value = (event.target as HTMLInputElement).files?.[0] ?? null
}

function clearFile() {
  file.value = null
  if (input.value) input.value.value = ''
}
</script>

<template>
  <div class="flex min-w-0 flex-col items-start gap-2">
    <UiAction type="button" variant="custom" size="custom" pre-icon="attachment" icon-class="size-5 shrink-0" class="max-w-full rounded-3xl border-2 border-white px-10 py-4 font-semibold text-white hover:bg-white hover:text-primary" @click="input?.click()">
      <span class="min-w-0 truncate">{{ file?.name || label }}</span>
    </UiAction>
    <input ref="input" :name="name" :accept="accept" type="file" class="hidden" @change="selectFile">
    <UiAction v-if="file" type="button" variant="link" size="custom" class="text-sm text-white underline" @click="clearFile">{{ removeText }}</UiAction>
    <UiText v-if="error" variant="custom" class="text-sm font-semibold text-white">{{ error }}</UiText>
  </div>
</template>
