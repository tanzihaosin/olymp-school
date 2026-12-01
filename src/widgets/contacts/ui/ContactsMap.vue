<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import type { ContactsProps } from '../model/Contacts.types'

interface MapInstance {
  addChild: (child: unknown) => MapInstance
  destroy: () => void
  setLocation: (location: { zoom: number, duration: number }) => void
  readonly zoom: number
}
interface MapsApi {
  ready: Promise<void>
  YMap: new (element: HTMLElement, options: object) => MapInstance
  YMapDefaultSchemeLayer: new (options: object) => unknown
  YMapDefaultFeaturesLayer: new (options: object) => unknown
  YMapMarker: new (options: object, element: HTMLElement) => unknown
}

declare global { interface Window { ymaps3?: MapsApi } }

const props = defineProps<{ map: ContactsProps['map'], reviewsUrl: string }>()
const config = useRuntimeConfig()
const mapElement = ref<HTMLElement | null>(null)
const visible = ref(false)
const failed = ref(false)
let mapInstance: MapInstance | undefined
let disposed = false
let currentZoom = props.map.zoom

const { stop } = useIntersectionObserver(mapElement, ([entry]) => {
  if (entry?.isIntersecting) {
    visible.value = true
    stop()
  }
}, { rootMargin: '300px' })

async function loadMap() {
  if (!mapElement.value || !config.public.yandexMapsApiKey) {
    failed.value = true
    return
  }
  try {
    if (!window.ymaps3) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.src = `https://api-maps.yandex.ru/v3/?apikey=${encodeURIComponent(config.public.yandexMapsApiKey)}&lang=ru_RU`
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Map script failed to load'))
        document.head.appendChild(script)
      })
    }
    const api = window.ymaps3
    if (!api) throw new Error('Map API unavailable')
    await Promise.race([api.ready, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Map loading timed out')), 15000))])
    if (disposed || !mapElement.value) return
    const marker = document.createElement('div')
    marker.className = 'flex -translate-y-full items-center gap-3'
    const pin = document.createElement('span')
    pin.className = 'block size-6 shrink-0 rounded-full border-4 border-white bg-error shadow-lg'
    const label = document.createElement('span')
    label.className = 'flex w-52 flex-col rounded-lg bg-white p-3 text-sm shadow-lg'
    const title = document.createElement('strong')
    title.textContent = props.map.markerTitle
    const subtitle = document.createElement('span')
    subtitle.textContent = props.map.markerSubtitle
    label.append(title, subtitle)
    marker.append(pin, label)
    mapInstance = new api.YMap(mapElement.value, { location: { center: props.map.center, zoom: props.map.zoom }, behaviors: ['drag', 'pinchZoom', 'dblClick'] })
      .addChild(new api.YMapDefaultSchemeLayer({}))
      .addChild(new api.YMapDefaultFeaturesLayer({}))
      .addChild(new api.YMapMarker({ coordinates: props.map.marker }, marker))
  } catch {
    if (!disposed) failed.value = true
  }
}

function zoom(delta: number) {
  if (!mapInstance) return
  currentZoom = Math.max(0, Math.min(20, mapInstance.zoom + delta))
  mapInstance.setLocation({ zoom: currentZoom, duration: 200 })
}

watch(visible, (value) => { if (value) void loadMap() })
onBeforeUnmount(() => { disposed = true; stop(); mapInstance?.destroy() })
</script>

<template>
  <div class="mt-9 flex flex-col gap-5 md:relative md:block">
    <div class="bg-primary-light relative h-[480px] w-full md:h-[740px]">
      <div ref="mapElement" class="size-full" />
      <div v-if="failed" class="absolute inset-0 flex items-center justify-center">
        <UiAction :to="map.link" variant="primary">{{ map.linkText }}</UiAction>
      </div>
      <div v-else-if="visible" class="absolute top-1/2 right-3 z-10 flex -translate-y-1/2 flex-col overflow-hidden rounded-lg bg-white text-2xl shadow-md">
        <button type="button" class="size-10 cursor-pointer" @click="zoom(1)">+</button>
        <button type="button" class="size-10 cursor-pointer" @click="zoom(-1)">−</button>
      </div>
    </div>
    <iframe :src="reviewsUrl" loading="lazy" class="h-[500px] w-full rounded-lg border border-stroke/20 md:absolute md:top-4 md:left-4 md:h-[calc(100%-2rem)] md:w-[400px] lg:w-[450px]" />
  </div>
</template>
