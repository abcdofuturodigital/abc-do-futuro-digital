<script setup>
import CapaCoordenacaoMotora from '../../assets/capa-coordenacao-motora.js'
import CapaVogais from '../../assets/capa-vogais.js'
import CapaSilabasSimples from '../../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../../assets/capa-livro-colorir.js'
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL } from '../../config/product.js'
</script>

<template>
<header class="hero">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-left">
      <div class="hero-copy">
        <h1><span class="kit-word">Kit</span><span class="hl">Alfabetização</span></h1>
        <p class="sub">+200 páginas de atividades e gabaritos, prontas para imprimir e apoiar a alfabetização em casa ou na escola.</p>
      </div>
      <div class="hero-badges">
        <div class="pill pill-green"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/></svg><span>Acesso imediato</span></div>
        <div class="pill pill-blue"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6c-1.5-1.6-4-2-7-2v14c3 0 5.5.4 7 2 1.5-1.6 4-2 7-2V4c-3 0-5.5.4-7 2Z"/><path d="M12 6v14"/></svg><span>Alinhado à BNCC</span></div>
        <div class="pill pill-orange"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7.5 9 6 9-6"/></svg><span>PDF no seu e-mail</span></div>
        <div class="pill pill-yellow"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg><span>Pronto para imprimir</span></div>
      </div>
      <div class="hero-buy">
        <div class="price-row">
          <div class="price">{{ PRODUCT_PRICE_LABEL }}</div>
          <div class="price-note">3 cadernos + 2 bônus · pagamento único</div>
        </div>
        <a class="cta" :href="HOTMART_CHECKOUT_URL">QUERO MEU KIT AGORA</a>
        <p class="cta-note">Pagamento pela Hotmart · garantia de 7 dias</p>
      </div>
      </div>
      <div class="hero-right">
      <div class="gallery" aria-label="Capas dos materiais do kit">
        <div class="gallery-row">
          <figure><img :src="CapaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora" fetchpriority="high"><figcaption>Coordenação Motora</figcaption></figure>
          <figure><img :src="CapaVogais" alt="Capa do Caderno das Vogais, com as letras A, E, I, O, U"><figcaption>Caderno das Vogais</figcaption></figure>
          <figure><img :src="CapaSilabasSimples" alt="Capa do Caderno de Sílabas Simples"><figcaption>Sílabas Simples</figcaption></figure>
        </div>
        <div class="gallery-row-bonus">
          <figure class="bonus-navy"><span class="bonus-flag">BÔNUS</span><img :src="CapaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit"><figcaption>Sílabas Complexas</figcaption></figure>
          <figure class="bonus-orange"><span class="bonus-flag">BÔNUS</span><img :src="CapaLivroColorir" alt="Capa do Livro de Colorir Animais da Fazenda, bônus do kit"><figcaption>Livro de Colorir</figcaption></figure>
        </div>
      </div>
      </div>
    </div>
  </div>
</header>
</template>
