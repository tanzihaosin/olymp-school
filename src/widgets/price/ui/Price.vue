<script setup lang="ts">
import type { PriceProps } from '../model/Price.types'
import { priceData } from '../model/Price.data'
import PriceBenefitCard from './PriceBenefitCard.vue'

withDefaults(defineProps<Partial<PriceProps>>(), {
  title: priceData.title,
  amount: priceData.amount,
  included: () => priceData.included,
  description: priceData.description,
  benefits: () => priceData.benefits,
  action: () => priceData.action,
})
const emit = defineEmits<{ action: [] }>()
const sliderOptions = { slidesPerView: 'auto' as const, spaceBetween: 24 }
defineOptions({ name: 'SchoolPrice' })
</script>

<template>
  <section class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">{{ title }}</UiHeading>
    <div class="bg-primary-light mt-9 grid overflow-hidden rounded-2xl min-[700px]:grid-cols-2">
      <div class="bg-primary flex flex-col items-center gap-6 rounded-2xl px-6 py-6 lg:px-12 lg:py-13">
        <UiText variant="custom" class="pt-9 text-3xl font-bold text-white lg:text-5xl">{{ amount }}</UiText>
        <ul class="flex flex-wrap justify-center gap-x-1.5 gap-y-3 text-center">
          <li v-for="item in included" :key="item.text" class="rounded-lg px-4 py-2.5 text-[13px]" :class="item.highlighted ? 'bg-price-highlight' : 'bg-white'">{{ item.text }}</li>
        </ul>
      </div>
      <div class="flex flex-col justify-center px-8 py-8 max-[699px]:items-center max-[699px]:text-center">
        <UiText variant="custom" class="max-w-[440px] text-base leading-6 lg:text-xl lg:leading-7">{{ description }}</UiText>
      </div>
    </div>
    <div v-if="benefits?.length" class="mx-auto mt-5 max-w-[872px]">
      <UiSwiper :options="sliderOptions" :slide-labels="benefits.map(benefit => benefit.title)" :navigation="false">
        <swiper-slide v-for="benefit in benefits" :key="benefit.title" class="h-auto! w-[200px]!">
          <PriceBenefitCard :benefit="benefit" />
        </swiper-slide>
        <template #controls="{ activePage, pageCount }">
          <div v-if="pageCount > 1" class="bg-primary/20 mt-5 h-1">
            <div class="bg-primary h-full transition-transform duration-300" :style="{ width: `${100 / pageCount}%`, transform: `translateX(${activePage * 100}%)` }" />
          </div>
        </template>
      </UiSwiper>
    </div>
    <div v-if="action" class="mt-9 flex justify-center"><UiAction :to="action.link" variant="secondary" class="max-w-[260px] text-center" @click="!action.link && emit('action')">{{ action.text }}</UiAction></div>
  </section>
</template>
