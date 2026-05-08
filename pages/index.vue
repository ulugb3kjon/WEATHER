<template>
  <div>
    <AppLoader :show="store.loading" />

    <div class="main-layout">
      <WeatherHeader />

      <main class="content">
        <div class="container">
        <div v-if="store.error && !store.current" class="error-state">
          <span>⚠️</span>
          <p>{{ store.error }}</p>
          <button class="btn retry-btn" @click="store.fetchWeather()">Повторить</button>
        </div>

        <template v-else-if="store.current">
          <div class="weather-top">
            <WeatherCurrent />
            <WeatherDetails />
          </div>
          <WeatherForecast />
        </template>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useWeatherStore } from '~/stores/weather'

const store = useWeatherStore()

onMounted(() => {
  store.fetchWeather('Tashkent')
})
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  padding: 0 32px 32px;

  @media (max-width: 480px) {
    padding: 0 16px 24px;
  }
}

.container {
  max-width: 1300px;
  margin: 0 auto;
  width: 100%;
}

.weather-top {
  display: flex;
  gap: 20px;
  align-items: stretch;

  @media (max-width: 700px) {
    flex-direction: column;
  }
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 80px 20px;
  font-size: 1.1rem;
  color: $text-muted-light;

  span { font-size: 3rem; }

  .dark & { color: $text-muted-dark; }
}

.retry-btn {
  padding: 10px 24px;
  background: $primary;
  color: #fff;
  border-radius: $radius-sm;
  font-weight: 600;

  &:hover { background: $primary-dark; }
}
</style>
