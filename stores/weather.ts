import { defineStore } from 'pinia'

interface CurrentWeather {
  temp: number
  feelsLike: number
  pressure: number
  precipitation: number
  windSpeed: number
  windDir: string
  condition: string
  icon: string
  time: string
  date: string
}

interface DayForecast {
  label: string
  date: string
  maxTemp: number
  minTemp: number
  condition: string
  icon: string
}

interface WeatherState {
  city: string
  current: CurrentWeather | null
  forecast: DayForecast[]
  loading: boolean
  error: string | null
  darkMode: boolean
  showForecast: boolean
}

const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Ясно',                    icon: 'sunny' },
  1:  { label: 'Преимущественно ясно',    icon: 'sunny' },
  2:  { label: 'Переменная облачность',   icon: 'rainy-sunny' },
  3:  { label: 'Пасмурно',               icon: 'cloudy' },
  45: { label: 'Туман',                   icon: 'cloudy' },
  48: { label: 'Изморозь',               icon: 'cloudy' },
  51: { label: 'Лёгкая морось',          icon: 'rainy-sunny' },
  53: { label: 'Морось',                 icon: 'light-rain' },
  55: { label: 'Сильная морось',         icon: 'light-rain' },
  61: { label: 'Небольшой дождь',        icon: 'rainy-sunny' },
  63: { label: 'Дождь',                  icon: 'rain' },
  65: { label: 'Сильный дождь',          icon: 'rain' },
  71: { label: 'Небольшой снег',         icon: 'light-rain' },
  73: { label: 'Снег',                   icon: 'light-rain' },
  75: { label: 'Сильный снег',           icon: 'rain' },
  77: { label: 'Снежные зёрна',          icon: 'light-rain' },
  80: { label: 'Небольшой ливень',       icon: 'rainy-sunny' },
  81: { label: 'Ливень',                 icon: 'rain' },
  82: { label: 'Сильный ливень',         icon: 'rain' },
  85: { label: 'Снежный ливень',         icon: 'light-rain' },
  86: { label: 'Сильный снежный ливень', icon: 'rain' },
  95: { label: 'Гроза',                  icon: 'rain' },
  96: { label: 'Гроза с градом',         icon: 'rain' },
  99: { label: 'Гроза с сильным градом', icon: 'rain' },
}

const WIND_DIRS = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ']

function windDirection(deg: number): string {
  return WIND_DIRS[Math.round(deg / 45) % 8]
}

const DAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const MONTHS_RU = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTHS_RU[d.getMonth()]}`
}

function formatDayLabel(dateStr: string, index: number): string {
  if (index === 0) return 'Сегодня'
  if (index === 1) return 'Завтра'
  const d = new Date(dateStr)
  return DAYS_RU[d.getDay()]
}

export const useWeatherStore = defineStore('weather', {
  state: (): WeatherState => ({
    city: 'Tashkent',
    current: null,
    forecast: [],
    loading: false,
    error: null,
    darkMode: false,
    showForecast: false,
  }),

  actions: {
    toggleDark() {
      this.darkMode = !this.darkMode
    },
    toggleForecast() {
      this.showForecast = !this.showForecast
    },

    async fetchWeather(cityName?: string) {
      this.loading = true
      this.error = null

      try {
        const name = cityName || this.city

        // Geocoding
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=ru&format=json`
        )
        const geoData = await geoRes.json()

        if (!geoData.results?.length) {
          this.error = 'Город не найден'
          return
        }

        const { latitude, longitude, name: resolvedName } = geoData.results[0]
        this.city = resolvedName

        // Weather
        const url = [
          'https://api.open-meteo.com/v1/forecast',
          `?latitude=${latitude}&longitude=${longitude}`,
          '&current=temperature_2m,apparent_temperature,surface_pressure,precipitation,wind_speed_10m,wind_direction_10m,weather_code',
          '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
          '&timezone=auto&forecast_days=7',
        ].join('')

        const wRes = await fetch(url)
        const w = await wRes.json()

        const cur = w.current
        const wmo = WMO_CODES[cur.weather_code] ?? { label: 'Неизвестно', icon: '🌡️' }

        const now = new Date(cur.time)
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')

        this.current = {
          temp: Math.round(cur.temperature_2m),
          feelsLike: Math.round(cur.apparent_temperature),
          pressure: Math.round(cur.surface_pressure * 0.750064),
          precipitation: cur.precipitation,
          windSpeed: Math.round(cur.wind_speed_10m / 3.6),
          windDir: windDirection(cur.wind_direction_10m),
          condition: wmo.label,
          icon: wmo.icon,
          time: `${hh}:${mm}`,
          date: formatDate(cur.time),
        }

        this.forecast = w.daily.time.map((dateStr: string, i: number) => {
          const code = w.daily.weather_code[i]
          const wmoDay = WMO_CODES[code] ?? { label: 'Неизвестно', icon: '🌡️' }
          return {
            label: formatDayLabel(dateStr, i),
            date: formatDate(dateStr),
            maxTemp: Math.round(w.daily.temperature_2m_max[i]),
            minTemp: Math.round(w.daily.temperature_2m_min[i]),
            condition: wmoDay.label,
            icon: wmoDay.icon,
          }
        })
      } catch {
        this.error = 'Ошибка получения данных'
      } finally {
        this.loading = false
      }
    },
  },
})
