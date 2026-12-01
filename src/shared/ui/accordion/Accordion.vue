<script setup lang="ts">
import type { AccordionProps } from './Accordion.types'

withDefaults(defineProps<AccordionProps>(), {
  variant: 'item',
  iconSize: 'size-5 md:size-7',
  disabled: false,
})

const isOpen = defineModel<boolean>({ default: false })

function onToggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div>
    <button
      type="button"
      class="border-primary flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border-2 px-4 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 md:rounded-[30px] md:px-7 md:py-4"
      :disabled="disabled"
      @click="onToggle"
    >
      <span class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-4">
        <span v-if="number !== undefined" class="shrink-0 font-mono text-base md:w-16">{{ number }}</span>
        <span class="min-w-0">
          <span class="text-base font-normal md:text-lg">{{ title }}</span>
          <span v-if="subtitle" class="mt-2 block text-base font-normal">{{ subtitle }}</span>
        </span>
      </span>

      <slot name="icon" :is-open="isOpen">
        <UiSvg
          :name="icon || (isOpen ? 'accordion-minus' : 'accordion-plus')"
          :class="[
            'shrink-0 transition-transform duration-200 motion-reduce:transition-none',
            'text-primary-dark',
            iconSize,
            isOpen && icon && 'rotate-180',
          ]"
        />
      </slot>
    </button>

    <div
      class="grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none"
      :class="isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      :inert="!isOpen || undefined"
    >
      <div class="overflow-hidden">
        <div class="px-4 pt-3 pb-2 md:px-7">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
