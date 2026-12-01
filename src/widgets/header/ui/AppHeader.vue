<script setup lang="ts">
import { headerData } from '../model/AppHeader.data'
import MobileMenu from './MobileMenu.vue'

const menuOpen = defineModel<boolean>({ default: false })
const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <header class="container flex items-center justify-between gap-6 py-3 lg:py-6">
    <div class="flex items-center gap-4">
      <UiAction
        v-for="logo in headerData.logos"
        :key="logo.link"
        :to="logo.link"
        :aria-label="logo.label"
        variant="custom"
        size="custom"
      >
        <img
          v-if="logo.kind === 'image'"
          :src="`${baseURL}${logo.image}`"
          alt=""
          class="w-28 sm:w-35"
        />
        <UiSvg v-else :name="logo.image" class="w-19 sm:w-21" />
      </UiAction>
    </div>

    <div class="hidden items-center gap-20 xl:flex">
      <nav aria-label="Основная навигация">
        <ul class="flex flex-wrap justify-center gap-x-10 gap-y-2 text-lg font-semibold">
          <li v-for="item in headerData.nav" :key="item.link">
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
      <UiAction :to="headerData.cta.link" target="_self" class="focus-visible:outline-offset-4">{{
        headerData.cta.text
      }}</UiAction>
    </div>
    <UiAction
      variant="custom"
      size="custom"
      icon="burger"
      icon-class="h-6 w-8"
      aria-label="Открыть меню"
      aria-controls="mobile-menu"
      :aria-expanded="menuOpen"
      class="text-primary hover:text-primary-dark p-2 focus-visible:outline-offset-4 xl:hidden"
      @click="menuOpen = true"
    />
  </header>
  <MobileMenu v-model="menuOpen" :config="headerData" />
</template>
