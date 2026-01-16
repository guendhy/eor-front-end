// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxtjs/tailwindcss", "nuxt-icon"],
  css: ["remixicon/fonts/remixicon.css"],
  ssr: true,
  runtimeConfig: {
    apiSecret: process.env.API_SECRET || "",
    public: {
      apiBaseUrl: process.env.API_BASE_URL || "https://blgf-eor.com/api",
    },
  },
  nitro: {
    preset: "aws-amplify",
    amplify: {
      runtime: "nodejs20.x",
    },
  },
  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css",
        },
      ],
    },
  },
  compatibilityDate: "2025-01-20",
});
