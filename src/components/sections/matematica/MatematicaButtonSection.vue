<template>
<section class="button-header">
  <div class="button-body">
    <a class="cta" :href="MATEMATICA_CHECKOUT_URL">QUERO MEU MATERIAL AGORA</a>
  </div>
</section>
</template>

<script setup>
import { MATEMATICA_CHECKOUT_URL } from '../../../config/matematica-product.js'
</script>

<style scoped>
.button-header {
  background: #fff;
}

.button-body {
  width: 350px;
  display: flex;
  margin: 0 auto;
}
</style>
