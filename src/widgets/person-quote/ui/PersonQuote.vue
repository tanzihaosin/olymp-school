<script setup lang="ts">
import type { PersonQuoteProps } from '../model/PersonQuote.types'

defineProps<PersonQuoteProps>()
</script>

<template>
  <section class="container">
    <div class="relative rounded-3xl bg-primary text-white" :class="variant === 'founder' ? 'flex min-h-[336px] items-center justify-between overflow-hidden pt-11 pr-5 pl-[72px] max-[1100px]:pl-10 max-[880px]:flex-col max-[880px]:items-start max-[880px]:pt-22 max-[660px]:px-5' : 'grid grid-cols-[28%_22%_50%] items-end max-[900px]:grid-cols-[45%_55%] max-[520px]:flex max-[520px]:flex-col max-[520px]:items-stretch max-[520px]:overflow-hidden'">
      <UiSvg v-if="variant === 'founder'" name="quote" class="absolute top-2 left-4 h-[42px] w-[60px] text-white/20" />
      <div :class="variant === 'founder' ? 'order-3 relative z-10 w-full max-w-[220px] pb-11 max-[880px]:max-w-[350px]' : 'relative z-10 self-center py-7 pl-7 max-[900px]:p-7 max-[520px]:order-2 max-[520px]:min-h-80 max-[520px]:self-stretch max-[520px]:pt-0 max-[520px]:pr-[42%] max-[520px]:pb-12 max-[520px]:pl-5'">
        <UiHeading as="h2" variant="custom" :class="variant === 'founder' ? 'text-xl font-bold max-[660px]:max-w-[150px]' : 'mb-3.5 text-xl leading-[1.1] font-bold max-[520px]:text-lg'">{{ name }}</UiHeading>
        <UiText variant="custom" :class="variant === 'founder' ? 'mt-3 text-sm font-normal max-[660px]:max-w-[190px] max-[660px]:pb-12' : 'text-sm leading-[1.4] max-[520px]:text-[13px]'">{{ description }}</UiText>
      </div>
      <div :class="variant === 'founder' ? 'order-2 relative w-full max-w-[250px] self-end max-[950px]:max-w-[220px] max-[880px]:absolute max-[880px]:right-0 max-[880px]:bottom-0 max-[880px]:max-w-[260px] max-[525px]:-right-12 max-[525px]:max-w-[220px]' : 'relative self-stretch max-[900px]:min-h-75 max-[520px]:absolute max-[520px]:right-0 max-[520px]:bottom-0 max-[520px]:h-72.5 max-[520px]:min-h-0 max-[520px]:w-[48%]'">
        <NuxtImg :src="image" :alt="name" :class="variant === 'founder' ? 'absolute right-0 bottom-0 w-full' : 'absolute bottom-0 left-1/2 h-[calc(100%+70px)] w-auto max-w-none -translate-x-1/2 object-contain object-bottom max-[900px]:h-[calc(100%+60px)] max-[520px]:right-0 max-[520px]:left-auto max-[520px]:h-full max-[520px]:translate-x-0'" />
      </div>
      <blockquote :class="variant === 'founder' ? 'order-1 relative z-10 max-w-[500px] pb-11 text-2xl font-medium max-[1100px]:max-w-[400px] max-[1100px]:text-xl max-[950px]:max-w-[350px]' : 'relative self-center py-8.5 pr-7.5 pl-9.5 text-2xl leading-[1.3] font-medium max-[900px]:col-span-full max-[900px]:pt-9 max-[900px]:pr-7 max-[900px]:pb-7.5 max-[900px]:pl-16 max-[900px]:text-[23px] max-[520px]:order-1 max-[520px]:self-stretch max-[520px]:px-5 max-[520px]:pt-22 max-[520px]:pb-12 max-[520px]:text-[19px] max-[520px]:leading-normal'">
        <UiSvg v-if="variant === 'expert'" name="quote" class="absolute top-1 -left-7.5 w-15 text-white/20 max-[900px]:top-3 max-[900px]:left-4 max-[900px]:w-11 max-[520px]:left-5 max-[520px]:w-15" />
        <p>{{ quote }}</p>
      </blockquote>
    </div>
  </section>
</template>
