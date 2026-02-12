import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  css: ['~/assets/css/main.css'],
  ssr: false,
  devtools: { enabled: true }
})