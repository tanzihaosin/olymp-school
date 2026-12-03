<script setup lang="ts">
import { GrantsHero } from '~/widgets/grants/hero'
import { data } from '../model/GrantsPage.data'
</script>

<template>
  <GrantsHero v-bind="data.hero" />
</template>
