
import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import MatematicaPage from '../pages/MatematicaPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/kit-alfabetizacao',
    name: 'kitalfabetizacao',
    component: HomePage,
  },
  {
    path: '/atividade-matematica',
    name: 'matematica',
    component: MatematicaPage,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
