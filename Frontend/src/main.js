import { createApp } from 'vue'
import { createPinia } from 'pinia';
import { createPersistedState } from 'pinia-plugin-persistedstate';
import App from './App.vue'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.js'

const app = createApp(App)
const pinia = createPinia();

pinia.use(
    createPersistedState({
        storage: sessionStorage,
        auto: true
    })
)

app.use(pinia)
app.mount('#app')