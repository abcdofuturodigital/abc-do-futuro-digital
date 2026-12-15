<script setup>
import {
  MATEMATICA_CHECKOUT_URL,
  MATEMATICA_PRICE_LABEL
} from '../../../config/matematica-product.js'
</script>

<template>
<section class="offer-section">
  <div class="wrap">
    <div class="offer">
      <div>
        <span class="kicker">Oferta</span>
        <h2>Tudo o que você recebe</h2>
        <h3 class="offer-cat">5 CADERNOS COMPLETOS</h3>
        <ul class="checklist">
          <li>Matemática 1º ano + Gabarito</li>
          <li>Matemática 2º ano + Gabarito</li>
          <li>Matemática 3º ano + Gabarito</li>
          <li>Matemática 4º ano + Gabarito</li>
          <li>Matemática 5º ano + Gabarito</li>
          <li>Certificado incluído</li>
          <li>Acesso vitalício</li>
        </ul>
      </div>
      <div class="offer-side">
        <div class="offer-badge">5 CADERNOS COMPLETOS</div>
        <div class="price">{{ MATEMATICA_PRICE_LABEL }}</div>
        <div class="price-note">pagamento único · sem mensalidade</div>
        <a class="cta" :href="MATEMATICA_CHECKOUT_URL">QUERO MEU MATERIAL AGORA</a>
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
  border:1px solid var(--navy-soft);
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
