<template>
  <div class="app" :class="{ dark: store.darkMode }">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { useWeatherStore } from '~/stores/weather'

const store = useWeatherStore()

useHead({
  title: 'Vue Weather',
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' },
  ],
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
})
</script>
