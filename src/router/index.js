import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import MatematicaPage from '../pages/MatematicaPage.vue'

const DEFAULT_TITLE = 'Kit Alfabetização | ABC do Futuro Digital'
const DEFAULT_DESCRIPTION = '+200 páginas de atividades e gabaritos, prontas para imprimir e apoiar a alfabetização em casa ou na escola. Coordenação Motora + Caderno das Vogais + Sílabas Simples + 2 bônus: Sílabas Complexas e Livro de Colorir Animais da Fazenda. PDF por e-mail, alinhado à BNCC, R$ 29,90 com garantia de 7 dias pela Hotmart.'
const MATEMATICA_DESCRIPTION = '+700 páginas de atividades de Matemática do 1º ao 5º ano, com 5 cadernos completos, gabaritos e certificado. Material em PDF, alinhado à BNCC e pronto para imprimir, para apoiar o ensino em casa ou na escola. Pagamento único de R$ 39,90, com garantia de 7 dias pela Hotmart.'

const PIXEL_BY_ROUTE = {
  home: '4601194393487433',
  kitalfabetizacao: '4601194393487433',
  ativadesmatematica: '1198115442784561',
}

const initializedPixels = new Set()

function trackRouteView(route) {
  const pixelId = PIXEL_BY_ROUTE[route.name]

  // A página inicial e /kit-alfabetizacao representam o mesmo produto.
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
    meta: { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  },
  {
    path: '/kit-alfabetizacao',
    name: 'kitalfabetizacao',
    component: HomePage,
    meta: { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  },
  {
    path: '/atividades-matematica',
    name: 'ativadesmatematica',
    component: MatematicaPage,
    meta: {
      title: 'Atividades de Matemática | ABC do Futuro Digital',
      description: MATEMATICA_DESCRIPTION,
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  document.title = to.meta.title || DEFAULT_TITLE

  const description = to.meta.description || DEFAULT_DESCRIPTION
  let descriptionTag = document.querySelector('meta[name="description"]')

  if (!descriptionTag) {
    descriptionTag = document.createElement('meta')
    descriptionTag.setAttribute('name', 'description')
    document.head.appendChild(descriptionTag)
  }

  descriptionTag.setAttribute('content', description)

  trackRouteView(to)
})

export default router
