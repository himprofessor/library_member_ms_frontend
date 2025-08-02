import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import BaseCard from './components/common/BaseCard.vue'
import SmallText from './components/common/SmallText.vue'
import Heading from './components/common/Heading.vue'

const app = createApp(App)

app.use(createPinia())
app.component("BaseCard", BaseCard)
app.component("SmallText", SmallText)
app.component("Heading", Heading)
app.use(router)

app.mount('#app')
