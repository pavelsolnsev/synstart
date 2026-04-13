/* eslint-disable max-len */

const apiBase = process.env.NODE_ENV === 'development'
  ? (process.env.API_URL_DEV || '')
  : (process.env.API_URL_PROD || '');
const axiosBaseURL = apiBase ? `${String(apiBase).replace(/\/?$/, '/')}v1/` : '';

export default {
  debug: process.env.NODE_ENV !== 'production',
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'Профориентация (демо / портфолио)',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'Демонстрационный фронтенд профориентационной платформы для портфолио. Без привязки к реальной организации.',
      },
      { hid: 'robots', name: 'robots', content: 'noindex, nofollow' },
      { name: 'theme-color', content: '#fff' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
    ],
    link: [
      { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicons/favicon.ico' },
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      {
        rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png',
      },
      {
        rel: 'icon', sizes: '32x32', href: '/favicon-32x32.png', type: 'image/png',
      },
      { rel: 'apple-touch-icon-precomposed', href: '/apple-touch-icon-precomposed.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'apple-touch-icon', sizes: '57x57', href: '/apple-touch-icon-57x57.png' },
      { rel: 'apple-touch-icon', sizes: '60x60', href: '/apple-touch-icon-60x60.png' },
      { rel: 'apple-touch-icon', sizes: '72x72', href: '/apple-touch-icon-72x72.png' },
      { rel: 'apple-touch-icon', sizes: '76x76', href: '/apple-touch-icon-76x76.png' },
      { rel: 'apple-touch-icon', sizes: '114x114', href: '/apple-touch-icon-114x114.png' },
      { rel: 'apple-touch-icon', sizes: '120x120', href: '/apple-touch-icon-120x120.png' },
      { rel: 'apple-touch-icon', sizes: '144x144', href: '/apple-touch-icon-144x144.png' },
      { rel: 'apple-touch-icon', sizes: '152x152', href: '/apple-touch-icon-152x152.png' },
      { rel: 'apple-touch-icon', sizes: '167x167', href: '/apple-touch-icon-167x167.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon-180x180.png' },
      { rel: 'apple-touch-icon', sizes: '1024x102', href: '/apple-touch-icon-1024x1024.png' },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    './assets/styles/main.scss',
    '@cwespb/synergyui/lib/synergyui.css',
    'swiper/css/swiper.min.css',
    'vue-tel-input/dist/vue-tel-input.css',
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: '@/plugins/vue-awesome-swiper', mode: 'client' },
    { src: '@/plugins/lander.js', mode: 'client' },
    { src: '@/plugins/vue-chart.js', mode: 'client' },
    { src: '@/plugins/local-storage.js', mode: 'client' },
    { src: '@/plugins/pages-protection.js', mode: 'client' },
    '~/plugins/base-axios.js',
    '~/plugins/nuxt-axios.js',
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    '~/components',
    { path: '~/components/_ui/', extensions: ['vue'] },
    { path: '~/components/admin/', extensions: ['vue'] },
  ],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/stylelint
    '@nuxtjs/stylelint-module',
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    // https://go.nuxtjs.dev/pwa
    '@nuxtjs/pwa',
    // https://github.com/nuxt-community/robots-module
    '@nuxtjs/robots',
    // https://github.com/nuxt-community/gtm-module
    '@nuxtjs/gtm',
    // https://www.npmjs.com/package/nuxt-facebook-pixel-module
    'nuxt-facebook-pixel-module',
    '@nuxtjs/redirect-module',
    // https://www.npmjs.com/package/vue2-editor
    'vue2-editor/nuxt',
  ],

  // Axios module configuration: https://go.nuxtjs.dev/config-axios

  axios: {
    baseURL: axiosBaseURL,
    debug: false,
  },

  /* auth: {
    strategies: {
      laravelJWT: {
        provider: 'laravel/jwt',
        url: 'https://api.example.com/v1',
        endpoints: {
          login: { url: '/auth/login', method: 'post', propertyName: false },
          logout: { url: '/auth/logout', method: 'post', propertyName: false },
          refresh: { url: '/auth/refresh', method: 'post', propertyName: false },
          user: { url: '/auth/user', method: 'get', propertyName: false },
        },
        token: {
          property: 'access_token',
          maxAge: 60 * 60,
        },
        refreshToken: {
          maxAge: 20160 * 60,
        },
      },
    },
    redirect: {
      login: '/',
      logout: '/',
    },

  }, */

  /* router: {
    middleware: ['loggedIn'],
  }, */

  loading: '~/components/s_loader/s_loader',

  // PWA module configuration: https://go.nuxtjs.dev/pwa
  pwa: {
    manifest: {
      lang: 'ru',
      name: 'Профориентация (демо)',
      short_name: 'Профориентация',
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},

  env: {
    baseUrl: apiBase,
    baseUrlSys3: process.env.NODE_ENV === 'development'
      ? (process.env.NUXT_ENV_S3BACKET_DEV || '')
      : (process.env.NUXT_ENV_S3BACKET || ''),
    NUXT_ENV_S3BACKET: process.env.NUXT_ENV_S3BACKET || '',
    SITE_FB_PIXEL: process.env.SITE_FB_PIXEL || '',
    SITE_GTM: process.env.SITE_GTM || '',
    CODE_SERVICE_ORIGIN: process.env.CODE_SERVICE_ORIGIN || '',
    DADATA_TOKEN: process.env.DADATA_TOKEN || '',
    LANDER_BASE_URL: process.env.LANDER_BASE_URL || '',
    ADMIN_API_PREFIX: process.env.ADMIN_API_PREFIX || 'demo-adm',
  },

  publicRuntimeConfig: {
    SITE_URL: process.env.SITE_URL || '',
    SHARE_BASE_URL: process.env.SHARE_BASE_URL || '',
  },

  // robots.txt
  robots: {
    UserAgent: '*',
    Disallow: '/',
  },

  // GTM
  gtm: {
    id: process.env.SITE_GTM || '',
    enabled: Boolean(process.env.SITE_GTM),
  },

  // Facebook pixel
  facebook: {
    track: 'PageView',
    pixelId: process.env.SITE_FB_PIXEL || '',
    autoPageView: true,
    disabled: !process.env.SITE_FB_PIXEL,
  },

};
