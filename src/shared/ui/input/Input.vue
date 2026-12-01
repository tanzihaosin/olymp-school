<script setup lang="ts">
import type { InputProps } from './Input.types'

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<InputProps>(), { type: 'text', disabled: false })
const model = defineModel<string | number>()
const generatedId = useId()
const attrs = useAttrs()
const inputId = () => typeof attrs.id === 'string' ? attrs.id : generatedId
const fieldClasses = 'w-full rounded-[9px] border bg-primary-light px-5 py-5 text-base font-normal text-foreground placeholder:text-foreground outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-50'
</script>

<template>
  <div>
    <label v-if="label" :for="inputId()" class="mb-1 block text-sm font-light" :class="error && 'text-error'">{{ label }}</label>
    <input
      :id="inputId()"
      v-model="model"
      v-bind="$attrs"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[fieldClasses, 'h-16', error ? 'border-error focus:border-error' : 'border-foreground-muted']"
    >
    <p v-if="error" :id="`${inputId()}-error`" class="text-error mt-1 text-xs">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId()}-hint`" class="mt-1 text-xs">{{ hint }}</p>
  </div>
</template>
