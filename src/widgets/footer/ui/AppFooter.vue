<script setup lang="ts">
import { footerData } from '../model/Footer.data'
</script>

<template>
  <footer id="footer" class="bg-primary-dark text-white">
    <div class="mx-auto max-w-[1200px] space-y-8 px-4 pt-9 pb-8 sm:space-y-11 sm:px-[30px] sm:pt-7 sm:pb-4">
      <div class="flex flex-col justify-between gap-11 lg:flex-row">
        <div class="flex flex-col gap-8 sm:flex-row sm:gap-14">
          <div class="flex flex-row items-center justify-center gap-3 lg:flex-col lg:items-start lg:justify-start lg:gap-8">
            <UiAction v-for="logo in footerData.logos" :key="logo.icon" :to="logo.link" :target="logo.external ? '_blank' : '_self'" variant="custom" size="custom">
              <UiSvg :name="logo.icon" class="brightness-0 invert" :class="logo.icon === 'mipt' ? 'h-7 w-[75px]' : logo.icon === 'olymp-school' ? 'h-11 w-[129px]' : 'h-10 w-20'" />
            </UiAction>
          </div>
          <nav class="max-lg:hidden">
            <ul class="space-y-3 sm:pt-1.5">
              <li v-for="item in footerData.navigation" :key="item.link"><UiAction :to="item.link" variant="link" size="custom">{{ item.text }}</UiAction></li>
            </ul>
          </nav>
        </div>
        <address class="flex w-full flex-col items-center justify-between gap-7 text-center not-italic min-[661px]:flex-row min-[661px]:items-start min-[661px]:text-left lg:max-w-[553px] lg:pt-2">
          <nav class="lg:hidden">
            <ul class="space-y-3"><li v-for="item in footerData.navigation" :key="item.link"><UiAction :to="item.link" variant="link" size="custom">{{ item.text }}</UiAction></li></ul>
          </nav>
          <div class="flex flex-col items-center gap-5 min-[661px]:items-start">
            <UiAction :to="footerData.email.link" target="_self" variant="link" size="custom" class="text-base lg:text-xl">{{ footerData.email.text }}</UiAction>
            <div class="flex flex-col"><UiAction :to="footerData.phone.link" target="_self" variant="link" size="custom" class="text-base min-[661px]:justify-start lg:text-xl">{{ footerData.phone.text }}</UiAction><UiText as="span" variant="custom" class="text-xs">{{ footerData.phone.hours }}</UiText></div>
            <UiText variant="custom" class="text-xs lg:mt-3"><template v-for="(line, index) in footerData.address" :key="line"><br v-if="index" />{{ line }}</template></UiText>
          </div>
          <div class="flex max-w-[220px] flex-col items-center gap-6 min-[661px]:items-end min-[661px]:text-right">
            <div class="flex flex-col gap-5"><UiAction v-for="item in footerData.legalLinks" :key="item.link" :to="item.link" target="_blank" variant="custom" size="custom" class="inline! text-sm underline hover:no-underline min-[661px]:text-right">{{ item.text }}</UiAction></div>
            <div class="flex items-center gap-5">
              <UiAction v-for="social in footerData.socialLinks" :key="social.icon" :to="social.link" variant="custom" size="custom" class="transition-transform hover:scale-110">
                <UiSvg :name="social.icon" class="size-9 text-white" :class="social.icon === 'social-max' ? '' : '[&_path:first-child]:fill-white [&_path:last-child]:fill-primary-dark [&_path:first-child]:stroke-white'" />
              </UiAction>
            </div>
          </div>
        </address>
      </div>
      <UiText variant="custom" class="text-center text-sm sm:text-left">{{ footerData.copyright }}</UiText>
    </div>
  </footer>
</template>
