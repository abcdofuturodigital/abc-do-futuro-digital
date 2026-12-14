<script setup>
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL, PRODUCT_CONTENT_LABEL } from '../../config/product.js'
</script>

<template>
  <div class="sticky-cta">
    <div class="p">{{ PRODUCT_PRICE_LABEL }}<small>{{ PRODUCT_CONTENT_LABEL }}</small></div>
    <a class="cta" :href="HOTMART_CHECKOUT_URL">COMPRAR AGORA</a>
  </div>
</template>
