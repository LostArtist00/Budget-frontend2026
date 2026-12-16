// order matters: bootstrap after vuetify overrides shared base styles
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import 'bootstrap/dist/css/bootstrap.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
// only the components we actually use — keeps the bundle small
import { VBtn, VCard, VCardText, VCardTitle, VDialog, VSnackbar } from 'vuetify/components'

import App from './App.vue'
import router from './router'
import { persistPlugin } from './stores/persist'

const app = createApp(App)

const pinia = createPinia()
pinia.use(persistPlugin)

app.use(pinia)
app.use(router)
app.use(
  createVuetify({
    components: { VBtn, VCard, VCardText, VCardTitle, VDialog, VSnackbar },
    theme: {
      defaultTheme: 'light',
      themes: {
        dark: {
          dark: true,
          colors: {
            background: '#0b0c1f',
            surface: '#14163a',
          },
        },
      },
    },
  }),
)

app.mount('#app')