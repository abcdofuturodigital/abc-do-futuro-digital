<script setup>
import CapaCoordenacaoMotora from '../../../assets/capa-coordenacao-motora.js'
import CapaVogais from '../../../assets/capa-vogais.js'
import CapaSilabasSimples from '../../../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../../../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../../../assets/capa-livro-colorir.js'
import { HOTMART_CHECKOUT_URL, PRODUCT_PRICE_LABEL } from '../../../config/product.js'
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

<style scoped>
.hero {
  background:var(--cream);
  padding:30px 0 46px;
  color:var(--ink);
  text-align:center
}
.hero .wrap {
  max-width:1180px
}
.hero-grid {
  display:grid;
  grid-template-columns:minmax(0,1fr);
  grid-template-areas:"copy" "gallery" "badges" "buy";
  justify-items:center;
  row-gap:24px
}
.hero-left,.hero-right {
  display:contents
}
.hero-copy {
  grid-area:copy;
  width:100%
}
.hero-buy {
  grid-area:buy;
  width:100%;
  max-width:480px
}
.hero h1 {
  font-family:"Baloo 2","Plus Jakarta Sans",sans-serif;
  font-size:clamp(2.3rem,6vw,3.4rem);
  line-height:1.08;
  text-transform:uppercase;
  margin-bottom:12px;
  color:var(--navy)
}
.hero h1 .hl {
  color:var(--orange);
  display:block
}
.hero h1 .kit-word {
  display:block;
  font-size:.58em;
  color:var(--navy);
  letter-spacing:.05em
}
.hero .sub {
  font-size:1.12rem;
  color:var(--muted);
  font-weight:600;
  max-width:640px;
  margin:0 auto
}
.gallery {
  grid-area:gallery;
  width:100%;
  max-width:580px;
  background:var(--white);
  border:1px solid var(--line);
  border-radius:var(--radius);
  box-shadow:var(--shadow);
  padding:20px
}
.gallery-row {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:14px
}
.gallery-row-bonus {
  display:flex;
  justify-content:center;
  gap:14px;
  margin-top:26px
}
.gallery-row-bonus figure {
  width:calc((100% - 28px)/3)
}
.gallery figure {
  text-align:center;
  min-width:0;
  position:relative
}
.gallery img {
  width:100%;
  height:auto;
  border-radius:10px;
  border:3px solid #fff;
  box-shadow:0 8px 18px rgba(11,46,95,.18)
}
.gallery .bonus-navy img {
  border-color:var(--navy)
}
.gallery .bonus-orange img {
  border-color:var(--orange)
}
.gallery figcaption {
  font-size:.82rem;
  font-weight:800;
  color:var(--navy);
  margin-top:8px;
  line-height:1.25;
  min-height:2.5em;
  display:flex;
  align-items:flex-start;
  justify-content:center
}
.gallery .bonus-flag {
  position:absolute;
  top:-11px;
  left:50%;
  transform:translateX(-50%);
  z-index:2;
  white-space:nowrap;
  background:var(--orange);
  color:#fff;
  font-size:.7rem;
  font-weight:800;
  letter-spacing:.06em;
  padding:3px 10px;
  border-radius:999px;
  box-shadow:0 4px 10px rgba(11,46,95,.25)
}
.hero-badges {
  grid-area:badges;
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  gap:10px;
  width:100%;
  max-width:580px
}
.pill {
  display:flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  min-width:0;
  min-height:50px;
  padding:11px 16px;
  border-radius:999px;
  color:#fff;
  font-family:"Baloo 2","Plus Jakarta Sans",sans-serif;
  font-weight:800;
  font-size:.87rem;
  letter-spacing:-.01em;
  line-height:1.05;
  text-transform:uppercase;
  box-shadow:0 6px 14px rgba(11,46,95,.16)
}
.pill svg {
  width:22px;
  height:22px;
  flex:none;
  fill:none;
  stroke:currentColor;
  stroke-width:2.1;
  stroke-linecap:round;
  stroke-linejoin:round
}
.pill span {
  white-space:nowrap;
  min-width:0
}
.pill-blue {
  background:#124FDB
}
.pill-yellow {
  background:#FFC61A;
  color:#24304D
}
.pill-green {
  background:#128A44
}
.pill-orange {
  background:#E06F0B
}
.price-row {
  margin-bottom:14px
}
.price {
  font-family:"Baloo 2","Plus Jakarta Sans",sans-serif;
  font-size:2.7rem;
  font-weight:800;
  line-height:1;
  color:var(--navy)
}
.price-note {
  color:var(--muted);
  font-weight:700;
  font-size:.95rem;
  margin-top:4px
}
.hero .cta-note {
  color:var(--muted);
  text-align:center
}
@media(max-width:860px) {
  .hero {
    padding:20px 0 36px
  }
  .hero-grid {
    gap:18px
  }
  .hero h1 {
    font-size:2.2rem
  }
  .hero .sub {
    font-size:1.05rem
  }
  .gallery {
    padding:14px
  }
  .gallery-row {
    gap:9px
  }
  .gallery-row-bonus {
    gap:9px;
    margin-top:22px
  }
  .gallery-row-bonus figure {
    width:calc((100% - 18px)/3)
  }
  .gallery figcaption {
    font-size:.7rem
  }
  .hero-badges {
    gap:8px
  }
  .pill {
    gap:6px;
    min-height:46px;
    padding:10px;
    font-size:clamp(.58rem,2.6vw,.78rem)
  }
  .pill svg {
    width:18px;
    height:18px
  }
  .hero .cta-note {
    text-align:center
  }
}
@media(min-width:861px) {
  .hero {
    padding:44px 0 54px;
    text-align:left
  }
  .hero-grid {
    grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);
    grid-template-areas:"left right";
    column-gap:clamp(32px,4vw,48px);
    row-gap:0;
    align-items:center;
    justify-items:stretch
  }
  .hero-left {
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:26px;
    grid-area:left;
    min-width:0
  }
  .hero-right {
    display:flex;
    flex-direction:column;
    grid-area:right;
    min-width:0
  }
  .hero h1 {
    font-size:clamp(2.6rem,4.5vw,3.9rem);
    margin-bottom:14px
  }
  .hero .sub {
    margin:0;
    max-width:540px;
    font-size:1.22rem
  }
  .hero-badges {
    max-width:none;
    width:100%
  }
  .pill {
    font-size:clamp(.72rem,1.15vw,.95rem);
    padding:12px;
    gap:8px;
    min-height:58px
  }
  .pill svg {
    width:21px;
    height:21px
  }
  .hero-buy {
    max-width:none;
    width:100%
  }
  .hero-buy .price {
    font-size:3.3rem
  }
  .hero-buy .cta {
    padding:20px 28px;
    font-size:1.25rem;
    min-height:68px
  }
  .hero .cta-note {
    text-align:left
  }
  .gallery {
    max-width:none;
    width:100%;
    padding:20px
  }
  .gallery figcaption {
    min-height:1.25em;
    font-size:.85rem
  }
}
</style>
