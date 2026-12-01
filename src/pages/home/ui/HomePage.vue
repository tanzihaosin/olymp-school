<script setup lang="ts">
import { data } from '../model/HomePage.data'
import { HeroSection } from '~/widgets/home/hero-section'
import { FounderQuote } from '~/widgets/home/founder-quote'
import { Stories } from '~/widgets/home/stories'
</script>

<template>
  <div>
    <UiMarquee class="bg-blue py-3 text-white" :speed="10">
      <span v-for="text in data.marquee" :key="text" class="font-semibold whitespace-nowrap">
        {{ text }}
      </span>
    </UiMarquee>
    <HeroSection v-bind="data.hero" />
    <Stories v-bind="data.stories" />
    <FounderQuote v-bind="data.founderQuote" />
  </div>
</template>


