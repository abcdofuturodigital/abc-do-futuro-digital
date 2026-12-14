<script setup>
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL } from '../../../config/product.js'
</script>

<template>
<section class="offer-section">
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

<style scoped>
.offer-section {
  background:var(--white)
}
.offer {
  background:#EEF4FF;
  border:2px solid var(--navy-soft);
  border-radius:22px;
  box-shadow:var(--shadow);
  padding:36px;
  display:grid;
  grid-template-columns:1.1fr .9fr;
  gap:32px;
  align-items:center;
  color:var(--ink)
}
.offer .kicker {
  background:var(--orange-soft);
  color:var(--orange-text)
}
.offer-cat {
  display:inline-block;
  background:var(--navy-soft);
  color:var(--navy);
  font-size:.92rem;
  font-weight:800;
  letter-spacing:.05em;
  text-transform:uppercase;
  padding:6px 14px;
  border-radius:999px;
  margin:18px 0 6px
}
.offer-cat:first-of-type {
  margin-top:14px
}
.offer-cat-bonus {
  background:var(--orange-soft);
  color:var(--orange-text)
}
.offer .checklist {
  margin-top:4px
}
.offer .checklist li::before {
  background:var(--white);
  color:var(--orange-text)
}
.offer-side {
  text-align:center;
  background:var(--white);
  border:1px solid var(--line);
  border-radius:16px;
  padding:28px 22px
}
.offer-badge {
  display:inline-block;
  background:var(--orange);
  color:#fff;
  font-weight:800;
  font-size:.92rem;
  letter-spacing:.06em;
  padding:6px 16px;
  border-radius:999px;
  margin-bottom:16px
}
.offer-side .price {
  font-size:3.2rem
}
.offer-side .price-note,.offer-side .cta-note {
  color:var(--muted)
}
.offer-side .cta {
  margin-top:18px
}
@media(max-width:860px) {
  .offer {
    grid-template-columns:1fr;
    padding:26px 18px;
    gap:22px
  }
}
@media(min-width:861px) {
  .offer {
    width:100%;
    margin:0 auto;
    grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);
    gap:36px;
    padding:40px
  }
}
</style>
