
import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import MatematicaPage from '../pages/MatematicaPage.vue'

const DEFAULT_TITLE = 'Kit Alfabetização | ABC do Futuro Digital'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: DEFAULT_TITLE },
  },
  {
    path: '/kit-alfabetizacao',
    name: 'kitalfabetizacao',
    component: HomePage,
    meta: { title: DEFAULT_TITLE },
  },
  {
    path: '/atividades-matematica',
    name: 'ativadesmatematica',
    component: MatematicaPage,
    meta: { title: 'Atividades de Matemática | ABC do Futuro Digital' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  document.title = to.meta.title || DEFAULT_TITLE
})

export default router
