<script setup lang="ts">
import { AppHeader } from '~/widgets/header'

const menuOpen = ref(false)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader v-model="menuOpen" />
    <main class="flex flex-1 flex-col" :inert="menuOpen || undefined">
      <slot />
    </main>
  </div>
</template>
