<script setup>
import HomePage from './pages/HomePage.vue'
import MatematicaPage from './pages/MatematicaPage.vue'

const isMatematicaPage = window.location.pathname.includes('matematica')
</script>

<template>
  <MatematicaPage v-if="isMatematicaPage" />
  <HomePage v-else />
</template>

<style>
:root {
  color-scheme:light;
  --navy:#0B2E5F;
  --navy-soft:#E3ECFA;
  --orange:#F96A12;
  --orange-dark:#DE5806;
  --orange-soft:#FFEADB;
  --orange-text:#B84A06;
  --gold:#F5B82E;
  --cream:#FFF9ED;
  --white:#FFFFFF;
  --ink:#000000;
  --muted:#000000;
  --line:#E9DFC9;
  --radius:18px;
  --shadow:0 8px 22px rgba(11,46,95,.12)
}
*,*::before,*::after {
  box-sizing:border-box
}
* {
  margin:0;
  padding:0
}
html {
  scroll-behavior:smooth
}
body {
  font-family:"Plus Jakarta Sans",system-ui,sans-serif;
  background:var(--cream);
  color:var(--ink);
  font-size:17px;
  line-height:1.55;
  -webkit-font-smoothing:antialiased
}
img {
  max-width:100%;
  display:block;
  height:auto
}
h1,h2,h3 {
  line-height:1.18;
  font-weight:800;
  letter-spacing:-.01em;
  color:var(--navy)
}
.wrap {
  max-width:1040px;
  margin:0 auto;
  padding:0 18px
}
section {
  padding:46px 0
}
.kicker {
  display:inline-block;
  background:var(--navy-soft);
  color:var(--navy);
  font-weight:800;
  font-size:.8rem;
  letter-spacing:.05em;
  text-transform:uppercase;
  padding:5px 13px;
  border-radius:999px
}
h2 {
  font-size:clamp(1.75rem,5vw,2.15rem);
  margin:12px 0 8px
}
.lead {
  color:var(--muted);
  font-weight:600;
  max-width:640px
}
.cta {
  display:flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  background:var(--orange);
  color:#fff;
  font-weight:800;
  font-size:1.14rem;
  letter-spacing:.02em;
  text-decoration:none;
  padding:17px 28px;
  border-radius:14px;
  min-height:60px;
  box-shadow:0 8px 18px rgba(249,106,18,.35);
  transition:background .15s,transform .15s;
  text-align:center
}
.cta:hover {
  background:var(--orange-dark);
  transform:translateY(-1px)
}
.cta-note {
  font-size:.9rem;
  color:var(--muted);
  margin-top:10px;
  font-weight:600;
  text-align:center
}
.checklist {
  list-style:none
}
.checklist li {
  padding:5px 0 5px 32px;
  position:relative;
  font-weight:700
}
.checklist li::before {
  content:"✓";
  position:absolute;
  left:0;
  top:4px;
  width:23px;
  height:23px;
  border-radius:50%;
  background:var(--navy-soft);
  color:var(--navy);
  display:grid;
  place-items:center;
  font-size:.8rem;
  font-weight:800
}
@media(max-width:860px) {
  body {
    font-size:16.5px
  }
  section {
    padding:38px 0
  }
}
@media(min-width:861px) {
  section .wrap,footer .wrap {
    max-width:1180px;
    margin:0 auto;
    padding:0 18px
  }
}
@media(prefers-reduced-motion:reduce) {
  html {
    scroll-behavior:auto
  }
  .cta {
    transition:none
  }
}
</style>
