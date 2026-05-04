// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    [
      'daredash',
      {
        // Default prefix is `dd`.
        // If you change it, update component tags and CSS variable references everywhere.
        prefix: 'dd',
        // Optional: point to a custom tokens file or directory.
        // tokens: './tokens',
        debug: false,
      },
    ],
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@nuxt/eslint',
    '@nuxt/test-utils/module',
    '@vueuse/nuxt',
    '@nuxtjs/html-validator',
  ],

  alias: {
    '@': '~/',
    '@api': '~/app/api',
    '@stores': '~/app/stores',
    '@types': '~/shared/types',
    '@utils': '~/shared/utils',
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Nuxt App',
    },
  },

  typescript: {
    strict: true,
    tsConfig: {
      vueCompilerOptions: {
        plugins: ['@vue/language-plugin-pug'],
      },
    },
  },

  pinia: {
    storesDirs: ['./app/stores/**'],
  },
});

// IMPORTANT:
// Restart the dev server after changing the DareDash prefix,
// because component registration and CSS variable generation depend on it.
