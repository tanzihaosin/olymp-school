<script setup lang="ts">
import { svgIcons } from './Svg.icons'
import type { SvgProps } from './Svg.types'

const props = defineProps<SvgProps>()


const icon = computed(() => {
  const found = svgIcons[props.name]
  if (!found) console.warn(`[UiSvg] SVG not found: ${props.name}`)
  return found ?? null
})

</script>

<template>
  <component
    :is="icon"
  />
</template>
