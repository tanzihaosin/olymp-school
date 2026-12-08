<script setup lang="ts">
import type { SubjectTeachersProps } from '../model/SubjectTeachers.types'

defineProps<SubjectTeachersProps>()
</script>

<template>
  <section v-if="items.length" class="container">
    <UiHeading as="h2" variant="custom" class="section-heading">
      <template v-for="(line, index) in title" :key="line"><br v-if="index" />{{ line }}</template>
    </UiHeading>
    <div class="mt-8 md:mt-12">
      <UiSwiper v-if="items.length > 1" :options="{ autoHeight: true, spaceBetween: 24, autoplay: false }" :slide-labels="items.map(item => item.name.join(' '))">
        <swiper-slide v-for="item in items" :key="item.name.join(' ')">
          <UiPersonCard v-bind="item" />
        </swiper-slide>
        <template #controls="{ activeIndex, previous, next, isBeginning, isEnd, goTo }">
          <div class="mt-8 flex items-center justify-center gap-8 text-primary">
            <UiAction variant="custom" size="custom" :disabled="isBeginning" class="disabled:text-foreground disabled:opacity-20" @click="previous()">
              <UiSvg name="chevron-right" class="size-6 rotate-180" />
            </UiAction>
            <div class="flex items-center gap-4">
              <UiAction v-for="(item, index) in items" :key="item.name.join(' ')" variant="custom" size="custom" class="size-3" @click="goTo(index)">
                <span class="size-2.5 rounded-full" :class="activeIndex === index ? 'bg-primary' : 'bg-foreground/20'" />
              </UiAction>
            </div>
            <UiAction variant="custom" size="custom" :disabled="isEnd" class="disabled:text-foreground disabled:opacity-20" @click="next()">
              <UiSvg name="chevron-right" class="size-6" />
            </UiAction>
          </div>
        </template>
        <template #fallback><UiPersonCard v-bind="items[0]!" /></template>
      </UiSwiper>
      <UiPersonCard v-else v-bind="items[0]!" />
    </div>
  </section>
</template>
