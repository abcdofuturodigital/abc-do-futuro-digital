import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import MatematicaPage from '../pages/MatematicaPage.vue'

const DEFAULT_TITLE = 'Kit Alfabetização | ABC do Futuro Digital'

const PIXEL_BY_ROUTE = {
  kitalfabetizacao: '4601194393487433',
  ativadesmatematica: '1198115442784561',
}

const initializedPixels = new Set()

function trackRouteView(route) {
  const pixelId = PIXEL_BY_ROUTE[route.name]

  // A página inicial não pertence a nenhum dos dois produtos.
  if (!pixelId || typeof window.fbq !== 'function') return

  if (!initializedPixels.has(pixelId)) {
    window.fbq('init', pixelId)
    initializedPixels.add(pixelId)
  }

  // Envia os eventos somente ao Pixel correspondente à rota atual.
  window.fbq('trackSingle', pixelId, 'PageView')
  window.fbq('trackSingle', pixelId, 'ViewContent')
}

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
  trackRouteView(to)
})

export default router
