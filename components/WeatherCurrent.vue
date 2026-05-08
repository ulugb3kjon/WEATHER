<template>
  <div v-if="store.current" class="current-card">
    <div class="current-card__temp">
      {{ store.current.temp }}<span class="deg">°</span>
    </div>
    <div class="current-card__icon">
      <WeatherIcon :id="store.current.icon" />
    </div>
    <div class="current-card__label">Сегодня</div>
    <div class="current-card__meta">
      <span>Время: {{ store.current.time }}</span>
      <span>Город: {{ store.city }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWeatherStore } from '~/stores/weather'
const store = useWeatherStore()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.current-card {
  background: $card-light;
  border-radius: $radius;
  padding: 28px 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  min-width: 220px;

  .dark & { background: $card-dark; }

  &__temp {
    font-size: 4rem;
    font-weight: 700;
    color: $primary;
    line-height: 1;

    .deg { font-size: 2.5rem; }
  }

  &__icon {
    margin: 4px 0;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
    width: 56px;
    height: 56px;

    svg { width: 100%; height: 100%; }
  }

  &__label {
    font-size: 1.5rem;
    font-weight: 600;
    color: $text-light;
    .dark & { color: $text-dark; }
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 8px;
    font-size: 0.9rem;
    color: $text-muted-light;
    .dark & { color: $text-muted-dark; }
  }
}
</style>
