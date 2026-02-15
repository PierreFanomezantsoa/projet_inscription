import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './assets/app.css'
import store from './store/store'

loadFonts()


createApp(App)
  .use(router)
  .use(vuetify)
  .use(store)
  .mount('#app')
