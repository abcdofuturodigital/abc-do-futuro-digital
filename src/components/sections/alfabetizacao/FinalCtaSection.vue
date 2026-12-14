<script setup>
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL } from '../../../config/product.js'
</script>

<template>
<section class="final-cta">
  <div class="wrap">
    <h2>APOIE A ALFABETIZAÇÃO COM ATIVIDADES PRONTAS!</h2>
    <p>Tenha atividades de alfabetização organizadas para imprimir e utilizar em casa ou na sala de aula.</p>
    <div class="price-line">Kit completo por {{ PRODUCT_PRICE_LABEL }}</div>
    <a class="cta" :href="HOTMART_CHECKOUT_URL">QUERO MEU KIT AGORA</a>
  </div>
</section>
</template>
