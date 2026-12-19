import { createApp } from 'vue'
import App from './App.vue'
import { liquid } from './lib/liquidGlass'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/instrument-sans'
import './styles/base.css'

createApp(App).directive('liquid', liquid).mount('#app')
