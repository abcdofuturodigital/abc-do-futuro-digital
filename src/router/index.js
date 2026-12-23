import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import MatematicaPage from '../pages/MatematicaPage.vue'

const DEFAULT_TITLE = 'Kit Alfabetização | ABC do Futuro Digital'

const PIXEL_BY_ROUTE = {
  kitalfabetizacao: '4601194393487433',
  ativadesmatematica: '1198115442784561',
}

const initializedPixels = new Set()
let activePixelId = null
let checkoutClickListenerInstalled = false

function getMetaPixel() {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return null
  }

  // O Vue Router controla os PageViews. Desativa o rastreamento automático
  // de mudanças no History API para evitar PageViews duplicados em rotas SPA.
  window.fbq.disablePushState = true

  return window.fbq
}

function trackRouteView(route) {
  const pixelId = PIXEL_BY_ROUTE[route.name] || null
  activePixelId = pixelId

  if (!pixelId) return

  const fbq = getMetaPixel()
  if (!fbq) {
    console.warn('[Meta Pixel] fbq não está disponível nesta navegação.')
    return
  }

  if (!initializedPixels.has(pixelId)) {
    fbq('init', pixelId)
    initializedPixels.add(pixelId)
  }

  // trackSingle garante que cada rota envie eventos somente ao Pixel do produto.
  fbq('trackSingle', pixelId, 'PageView')
  fbq('trackSingle', pixelId, 'ViewContent')
}

function installCheckoutClickTracking() {
  if (checkoutClickListenerInstalled || typeof window === 'undefined') return

  window.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement
    const link = target?.closest('a[href]')

    if (!link || !activePixelId) return

    let destination
    try {
      destination = new URL(link.href, window.location.href)
    } catch {
      return
    }

    if (destination.hostname !== 'pay.hotmart.com') return

    const fbq = getMetaPixel()
    if (fbq) {
      fbq('trackSingle', activePixelId, 'InitiateCheckout')
    }
  })

  checkoutClickListenerInstalled = true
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

installCheckoutClickTracking()

router.afterEach((to) => {
  document.title = to.meta.title || DEFAULT_TITLE
  trackRouteView(to)
})

export default router
