<template>
  <div class="forecast-section">
    <div class="forecast-section__controls">
      <button class="btn week-btn" :class="{ active: store.showForecast }" @click="store.toggleForecast()">
        На неделю
      </button>
      <button v-if="store.showForecast" class="btn cancel-btn" @click="store.toggleForecast()">
        Отменить
      </button>
    </div>

    <Transition name="slide">
      <div v-if="store.showForecast" class="forecast-grid">
        <div
          v-for="(day, i) in store.forecast"
          :key="i"
          class="forecast-card"
          :class="{ today: i === 0 }"
        >
          <div class="forecast-card__day">{{ day.label }}</div>
          <div class="forecast-card__date">{{ day.date }}</div>
          <div class="forecast-card__icon">
            <WeatherIcon :id="day.icon" />
          </div>
          <div class="forecast-card__temps">
            <span class="max">+{{ day.maxTemp }}°</span>
            <span class="min">+{{ day.minTemp }}°</span>
          </div>
          <div class="forecast-card__cond">{{ day.condition }}</div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useWeatherStore } from '~/stores/weather'
const store = useWeatherStore()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.forecast-section {
  margin-top: 24px;

  &__controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
}

.week-btn {
  padding: 10px 24px;
  background: $primary;
  color: #fff;
  border-radius: $radius-sm;
  font-weight: 600;
  font-size: 0.9rem;

  &:hover { background: $primary-dark; }
}

.cancel-btn {
  background: transparent;
  color: $text-muted-light;
  font-size: 0.9rem;

  .dark & { color: $text-muted-dark; }

  &:hover { color: $text-light; .dark & { color: $text-dark; } }
}

.forecast-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;

  @media (max-width: 900px) { grid-template-columns: repeat(4, 1fr); }
  @media (max-width: 560px) { grid-template-columns: repeat(2, 1fr); }
}

.forecast-card {
  background: $card-detail-light;
  border-radius: $radius;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  min-width: 110px;

  .dark & { background: $card-detail-dark; }

  &.today {
    background: $today-card;
    .dark & { background: lighten($card-detail-dark, 5%); }
  }

  &__day {
    font-weight: 600;
    font-size: 0.9rem;
    color: $text-light;
    .dark & { color: $text-dark; }
  }

  &__date {
    font-size: 0.75rem;
    color: $text-muted-light;
    .dark & { color: $text-muted-dark; }
  }

  &__icon {
    margin: 4px 0;
    width: 40px;
    height: 40px;

    svg { width: 100%; height: 100%; }
  }

  &__temps {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .max {
      font-size: 1rem;
      font-weight: 700;
      color: $primary;
    }
    .min {
      font-size: 0.8rem;
      color: $text-muted-light;
      .dark & { color: $text-muted-dark; }
    }
  }

  &__cond {
    font-size: 0.75rem;
    color: $text-muted-light;
    .dark & { color: $text-muted-dark; }
    line-height: 1.3;
  }
}

.slide-enter-active { transition: all 0.35s ease; }
.slide-leave-active { transition: all 0.25s ease; }
.slide-enter-from { opacity: 0; transform: translateY(-10px); }
.slide-leave-to   { opacity: 0; transform: translateY(-10px); }
</style>
