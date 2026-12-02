<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  label?: string
  options: { value: string | number, label: string, description?: string }[]
  placeholder?: string
  name?: string
  error?: string
  disabled?: boolean
}>(), { label: '', placeholder: '', name: '', error: '', disabled: false })
const emit = defineEmits<{ blur: [event: FocusEvent] }>()
const model = defineModel<string | number>()
const generatedId = useId()
const attrs = useAttrs()
const id = () => typeof attrs.id === 'string' ? attrs.id : generatedId
const root = ref<HTMLElement | null>(null)
const open = ref(false)
const selected = computed(() => props.options.find(option => option.value === model.value))
onClickOutside(root, () => { open.value = false })

function choose(value: string | number) {
  model.value = value
  open.value = false
}

function onFocusOut(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) {
    open.value = false
    emit('blur', event)
  }
}

function onEscape(event: KeyboardEvent) {
  if (!open.value) return
  event.stopPropagation()
  open.value = false
}
</script>

<template>
  <div ref="root" :class="$attrs.class" @focusout="onFocusOut" @keydown.esc="onEscape">
    <label v-if="label" :for="id()" class="mb-1 block text-sm font-light">{{ label }}</label>
    <div class="relative" :class="open ? 'z-20' : ''">
      <button
        :id="id()"
        type="button"
        :disabled="disabled"
        :class="['flex h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-lg border bg-primary-light px-5 text-left text-base font-normal text-foreground outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-error' : 'border-foreground-muted']"
        @click="open = !open"
      >
        <span>{{ selected?.label ?? placeholder }}</span>
        <UiSvg name="chevron-right" class="size-4 shrink-0 rotate-90 text-stroke" />
      </button>
      <input v-if="name" type="hidden" :name="name" :value="model" :disabled="disabled" />
      <ul v-if="open" class="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-lg bg-white py-1 text-foreground shadow-lg">
        <li v-for="option in options" :key="option.value">
          <button type="button" class="w-full cursor-pointer px-10 py-2 text-left text-sm hover:bg-primary-light focus:bg-primary-light focus:outline-none" :class="option.value === model ? 'bg-primary-light' : ''" @click="choose(option.value)">
            <span class="block">{{ option.label }}</span>
            <span v-if="option.description" class="block italic">{{ option.description }}</span>
          </button>
        </li>
      </ul>
    </div>
    <p v-if="error" :id="`${id()}-error`" class="text-error mt-1 text-xs">{{ error }}</p>
  </div>
</template>
