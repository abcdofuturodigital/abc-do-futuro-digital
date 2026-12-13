<script setup>
import CapaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import CapaVogais from '../assets/capa-vogais.js'
import CapaSilabasSimples from '../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../assets/capa-livro-colorir.js'
</script>

<template>
<header class="hero">
  <div class="wrap">
    <div class="brand"><span class="abc"><span>A</span><span>B</span><span>C</span></span> ABC do Futuro Digital</div>
    <div class="hero-grid">
      <div>
        <h1>Alfabetização <span class="hl">nas férias!</span></h1>
        <p class="sub">Atividades prontas para <strong>baixar, imprimir e utilizar com as crianças</strong> — uma trilha completa, na ordem certa, sem você precisar montar nada.</p>
        <div class="covers">
          <figure><img :src="CapaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora" fetchpriority="high"><figcaption>Coordenação Motora</figcaption></figure>
          <figure><img :src="CapaVogais" alt="Capa do Caderno das Vogais, com as letras A, E, I, O, U"><figcaption>Caderno das Vogais</figcaption></figure>
          <figure><img :src="CapaSilabasSimples" alt="Capa do Caderno de Sílabas Simples"><figcaption>Sílabas Simples</figcaption></figure>
          <figure><img :src="CapaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit"><figcaption><span class="bonus-tag">Bônus:</span> Sílabas Complexas</figcaption></figure>
          <figure><img :src="CapaLivroColorir" alt="Capa do Livro de Colorir Animais da Fazenda, bônus do kit"><figcaption><span class="bonus-tag">Bônus:</span> Livro de Colorir</figcaption></figure>
        </div>
        <div class="hero-badges">
          <div class="pill pill-blue"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6c-1.5-1.6-4-2-7-2v14c3 0 5.5.4 7 2 1.5-1.6 4-2 7-2V4c-3 0-5.5.4-7 2Z"/><path d="M12 6v14"/></svg><span>3 cadernos + 2 bônus</span></div>
          <div class="pill pill-yellow"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg><span>Pronto para imprimir</span></div>
          <div class="pill pill-green"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/></svg><span>Acesso imediato</span></div>
          <div class="pill pill-orange"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/></svg><span>PDF no seu e-mail</span></div>
        </div>
      </div>
      <div>
        <div class="hero-contents">
          <ul class="checklist">
            <li>Coordenação Motora</li>
            <li>Caderno das Vogais, com gabarito</li>
            <li>Caderno de Sílabas Simples</li>
            <li>Bônus: Sílabas Complexas</li>
            <li>Bônus: Livro de Colorir Animais da Fazenda</li>
            <li>PDF pronto para imprimir · BNCC</li>
          </ul>
        </div>
        <div class="price-row">
          <div class="price">R$ 29,90</div>
          <div class="price-note">3 cadernos + 2 bônus<br>pagamento único</div>
        </div>
        <a class="cta" href="https://pay.hotmart.com/G108080766B?checkoutMode=10&amp;bid=1792293294853">QUERO MEU KIT AGORA</a>
        <p class="cta-note">Pagamento pela Hotmart · PDF no seu e-mail após a confirmação · garantia de 7 dias</p>
      </div>
    </div>
  </div>
</header>
</template>
