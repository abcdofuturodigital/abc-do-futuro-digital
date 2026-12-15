<script setup>
import { MATEMATICA_WHATSAPP_URL } from '../../../config/matematica-product.js'
</script>

<template>
<footer>
  <div class="wrap">ABC do Futuro Digital · Materiais pedagógicos prontos para imprimir · BNCC<br>
  Dúvidas? <a :href="MATEMATICA_WHATSAPP_URL">Chame no WhatsApp</a></div>
</footer>
</template>

<style scoped>
footer {
  background:var(--white);
  border-top:1px solid var(--navy-soft);
  padding:26px 0 110px;
  text-align:center;
  color:var(--muted);
  font-weight:600;
  font-size:.92rem
}
footer a {
  color:var(--orange-text);
  font-weight:800
}
@media(min-width:861px) {
  footer {
    padding-bottom:34px
  }
}
</style>
