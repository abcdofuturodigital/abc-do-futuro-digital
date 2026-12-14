<script setup>
import {
  MATEMATICA_CHECKOUT_URL,
  MATEMATICA_PRICE_LABEL,
  MATEMATICA_CONTENT_LABEL
} from '../../../config/matematica-product.js'
</script>

<template>
  <div class="sticky-cta">
    <div class="purchase-info">{{ MATEMATICA_PRICE_LABEL }}<small>{{ MATEMATICA_CONTENT_LABEL }}</small></div>
    <a class="cta" :href="MATEMATICA_CHECKOUT_URL">COMPRAR AGORA</a>
  </div>
</template>

<style scoped>
.sticky-cta {
  display:none
}
@media(max-width:860px) {
  .sticky-cta {
    display:flex;
    position:fixed;
    left:0;
    right:0;
    bottom:0;
    z-index:50;
    background:var(--white);
    border-top:2px solid var(--orange);
    box-shadow:0 -6px 18px rgba(11,46,95,.12);
    padding:10px 14px calc(10px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));
    align-items:center;
    gap:14px
  }
  .sticky-cta .purchase-info {
    font-family:"Baloo 2","Plus Jakarta Sans",sans-serif;
    font-weight:800;
    font-size:1.3rem;
    line-height:1.05;
    white-space:nowrap;
    color:var(--navy)
  }
  .sticky-cta .purchase-info small {
    display:block;
    font-family:"Plus Jakarta Sans",system-ui,sans-serif;
    font-size:.7rem;
    color:var(--muted);
    font-weight:700
  }
  .sticky-cta .cta {
    flex:1;
    width:auto;
    padding:13px 14px;
    font-size:1.02rem;
    min-height:54px;
    box-shadow:none
  }
}
</style>
