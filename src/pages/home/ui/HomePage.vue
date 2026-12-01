<script setup lang="ts">
import { data } from '../model/HomePage.data'
</script>

<template>
  <div>
    <UiMarquee class="bg-blue py-3 text-white" :speed="10">
      <span v-for="text in data.marquee" :key="text" class="font-semibold whitespace-nowrap">
        {{ text }}
      </span>
    </UiMarquee>
    <div class="container"></div>
  </div>
</template>
