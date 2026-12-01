<script setup lang="ts">
const props = defineProps<{ mapUrl: string, reviewsUrl: string }>()
const config = useRuntimeConfig()
const mapSrc = computed(() => {
  const url = new URL(props.mapUrl)
  if (config.public.yandexMapsApiKey) url.searchParams.set('jsApiKey', config.public.yandexMapsApiKey)
  return url.toString()
})
</script>

<template>
  <div class="mt-9 flex flex-col gap-5 md:relative md:block">
    <iframe :src="mapSrc" loading="lazy" class="h-[480px] w-full border-0 md:h-[740px]" />
    <iframe :src="reviewsUrl" loading="lazy" class="h-[500px] w-full rounded-lg border border-stroke/20 md:absolute md:top-4 md:left-4 md:h-[calc(100%-2rem)] md:w-[400px] lg:w-[450px]" />
  </div>
</template>
