<script setup>
import CapaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import CapaVogais from '../assets/capa-vogais.js'
import CapaSilabasSimples from '../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../assets/capa-silabas-complexas.js'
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
          </div>
        </div>
        <div>
          <div class="hero-contents">
            <ul class="checklist">
              <li>Coordenação Motora</li>
              <li>Caderno das Vogais, com gabarito</li>
              <li>Caderno de Sílabas Simples</li>
              <li>Bônus: Sílabas Complexas</li>
              <li>PDF pronto para imprimir</li>
              <li>Alinhado à BNCC</li>
            </ul>
          </div>
          <div class="price-row">
            <div class="price">R$ 29,90</div>
            <div class="price-note">3 cadernos + bônus<br>pagamento único</div>
          </div>
          <a class="cta" href="https://pay.hotmart.com/G108080766B?checkoutMode=10&amp;bid=1792293294853">QUERO MEU KIT AGORA</a>
          <p class="cta-note">Pagamento pela Hotmart · PDF no seu e-mail após a confirmação · garantia de 7 dias</p>
        </div>
      </div>
    </div>
  </header>
</template>
