<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { grantsHeaderData, headerData } from '../model/AppHeader.data'
import MobileMenu from './MobileMenu.vue'

const menuOpen = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<{ variant?: 'default' | 'grants' }>(), { variant: 'default' })
const config = computed(() => props.variant === 'grants' ? grantsHeaderData : headerData)
const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 0)
</script>

<template>
  <header class="sticky top-0 z-40 bg-white transition-shadow" :class="{ 'shadow-[0_1px_9px_var(--color-header-shadow)]': scrolled }">
    <div class="container flex items-center justify-between gap-6 transition-[padding] duration-200" :class="scrolled ? 'py-1 lg:py-2' : 'py-3 lg:py-6'">
    <div class="flex items-center gap-2 sm:gap-4">
      <UiAction
        v-for="logo in config.logos"
        :key="logo.link"
        :to="logo.link"
        variant="custom"
        size="custom"
      >
        <NuxtImg
          v-if="logo.kind === 'image'"
          :src="logo.image"
          alt=""
          class="transition-[width] duration-200" :class="scrolled ? 'w-20 sm:w-24' : variant === 'grants' ? 'w-20 sm:w-35' : 'w-28 sm:w-35'"
        />
        <UiSvg v-else :name="logo.image" class="transition-[width] duration-200" :class="scrolled ? 'w-14 sm:w-16' : variant === 'grants' ? 'w-14 sm:w-21' : 'w-19 sm:w-21'" />
      </UiAction>
      <NuxtImg v-if="config.partnerLogo" :src="config.partnerLogo" alt="" class="w-16 sm:w-26" />
    </div>

    <div class="hidden items-center gap-20 xl:flex">
      <nav>
        <ul class="flex flex-wrap justify-center gap-x-10 gap-y-2 text-lg font-semibold">
          <li v-for="item in config.nav" :key="item.link">
            <UiAction
              :to="item.link"
              variant="custom"
              size="custom"
              class="hover:text-primary-dark focus-visible:outline-offset-4"
              >{{ item.text }}</UiAction
            >
          </li>
        </ul>
      </nav>
      <UiAction :to="config.cta.link" target="_self" class="focus-visible:outline-offset-4">{{
        config.cta.text
      }}</UiAction>
    </div>
    <UiAction
      variant="custom"
      size="custom"
      icon="burger"
      icon-class="h-6 w-8"
      class="text-primary hover:text-primary-dark p-2 focus-visible:outline-offset-4 xl:hidden"
      @click="menuOpen = true"
    />
    </div>
  </header>
  <MobileMenu v-model="menuOpen" :config="config" />
</template>
