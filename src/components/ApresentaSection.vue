<script setup>
import ProfBia from '../assets/prof-bia.js'
</script>

<template>
  <section class="apresenta">
    <div class="wrap apresenta-grid">
      <div>
        <span class="kicker">O kit</span>
        <h2>Férias sem perder o ritmo da leitura</h2>
        <p>Nas férias, a criança que estava avançando pode travar nas vogais e nas sílabas se ficar semanas sem praticar. O kit resolve isso com <strong>uma sequência pronta de atividades</strong>: você imprime a próxima página e acompanha, sem pesquisar folha solta na internet nem decidir o que vem depois.</p>
        <p>São <strong>3 cadernos em PDF, na ordem em que a alfabetização acontece</strong>, mais <strong>dois bônus</strong>: o passo seguinte da leitura e um livro de colorir para a diversão das férias. Serve para praticar em casa, no ritmo da criança, e também como material de apoio pedagógico.</p>
        <div class="trilha">
          <span>1 · Coordenação Motora</span><span class="seta">→</span>
          <span>2 · Vogais</span><span class="seta">→</span>
          <span>3 · Sílabas Simples</span><span class="seta">→</span>
          <span>Bônus · Sílabas Complexas</span><span class="seta">+</span>
          <span>Bônus · Livro de Colorir</span>
        </div>
      </div>
      <div class="bia-card">
        <img :src="ProfBia" alt="Prof. Bia, apresentadora da ABC do Futuro Digital" loading="lazy">
        <p><strong>Oi! Eu sou a Prof. Bia.</strong><br>Preparamos o kit para você só baixar, imprimir e começar — a ordem das atividades já vem pronta.</p>
      </div>
    </div>
  </section>
</template>
