<script setup>
import capaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import capaSilabasSimples from '../assets/capa-silabas-simples.js'
import capaVogais from '../assets/capa-vogais.js'
import profBia from '../assets/prof-bia.js'
</script>

<template>
<header class="hero">
  <div class="wrap">
    <div class="brand"><span class="abc"><span>A</span><span>B</span><span>C</span></span> ABC do Futuro Digital</div>
    <div class="hero-grid">
      <div>
        <span class="eyebrow">Kit Alfabetização</span>
        <h1>Seu filho trava nas <span class="hl">vogais</span> e nas <span class="hl2">sílabas</span>? A base se constrói um passo de cada vez.</h1>
        <p class="sub">Uma <strong>trilha completa na ordem certa: coordenação motora → vogais → sílabas simples</strong> — e ainda leva o <strong>Caderno de Sílabas Complexas de bônus</strong>. Tudo pronto para imprimir, sem você precisar montar atividade nenhuma.</p>
        <div class="chips">
          <span class="chip">3 cadernos + bônus</span>
          <span class="chip">Pronto para imprimir</span>
          <span class="chip">Alinhado à BNCC</span>
          <span class="chip">Garantia de 7 dias</span>
        </div>
        <div class="price-row">
          <div class="price">R$ 29,90<small>os 3 cadernos + bônus · pagamento único</small></div>
        </div>
        <a class="cta" href="https://pay.hotmart.com/G108080766B?checkoutMode=10&bid=1792293294853">Quero garantir o meu</a>
        <p class="cta-note">Pagamento pela Hotmart · o PDF chega no seu e-mail após a confirmação</p>
      </div>
      <div class="hero-visual">
        <div class="covers">
          <img :src="capaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora, para educação infantil de 3 a 6 anos">
          <img :src="capaVogais" alt="Capa do Caderno das Vogais, com as letras A, E, I, O, U coloridas">
          <img :src="capaSilabasSimples" alt="Capa do Caderno de Alfabetização Sílabas Simples, com blocos BA, CA, MA, PA">
        </div>
        <div class="bia-row">
          <div class="bia-tag">Oi! Eu sou a Prof. Bia</div>
          <img class="bia-badge" :src="profBia" alt="Prof. Bia, apresentadora da ABC do Futuro Digital, acenando e segurando materiais">
        </div>
      </div>
    </div>
  </div>
</header>
</template>
