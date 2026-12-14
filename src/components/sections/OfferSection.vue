<script setup>
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL } from '../../config/product.js'
</script>

<template>
<section class="oferta-sec">
  <div class="wrap">
    <div class="offer">
      <div>
        <span class="kicker">Oferta</span>
        <h2>Tudo o que você recebe</h2>
        <h3 class="offer-cat">3 CADERNOS PRINCIPAIS</h3>
        <ul class="checklist">
          <li>Caderno de Coordenação Motora</li>
          <li>Caderno das Vogais + Gabarito</li>
          <li>Caderno de Sílabas Simples + Gabarito</li>
        </ul>
        <h3 class="offer-cat offer-cat-bonus">2 BÔNUS INCLUSOS</h3>
        <ul class="checklist">
          <li>Caderno de Sílabas Complexas + Gabarito</li>
          <li>Livro de Colorir — Animais da Fazenda</li>
        </ul>
      </div>
      <div class="offer-side">
        <div class="offer-badge">3 CADERNOS + 2 BÔNUS</div>
        <div class="price">{{ PRODUCT_PRICE_LABEL }}</div>
        <div class="price-note">pagamento único · sem mensalidade</div>
        <a class="cta" :href="HOTMART_CHECKOUT_URL">QUERO MEU KIT AGORA</a>
        <p class="cta-note">PDF no seu e-mail após a confirmação</p>
      </div>
    </div>
  </div>
</section>
</template>
