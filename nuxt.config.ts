import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/fonts'
  ],
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  runtimeConfig: {
    // Private keys (only available on server-side)
    openrouterApiKey: process.env.OPENROUTER_API_KEY,
    openrouterAppName: process.env.OPENROUTER_APP_NAME || 'ChatSearch',
    openrouterAppUrl: process.env.OPENROUTER_BASE_URL || 'http://localhost:3000',
    
    // Public keys (exposed to client-side)
    public: {
      // Add any public config here if needed
    }
  }
})