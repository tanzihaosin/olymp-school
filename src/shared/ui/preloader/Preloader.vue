<script setup lang="ts">
defineProps<{ visible: boolean }>()
</script>

<template>
  <div
    v-if="visible"
    class="site-preloader fixed inset-0 z-100 flex items-center justify-center bg-primary"
  >
    <span class="size-12 animate-spin rounded-full border-2 border-white/25 border-t-white motion-reduce:animate-none" />
  </div>
</template>
