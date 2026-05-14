import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import OfflineView from './views/OfflineView.vue'
import ApiView from './views/ApiView.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/offline', component: OfflineView },
    { path: '/api', component: ApiView },
  ],
})

createApp(App).use(router).mount('#app')
