<script setup>
import capaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import capaSilabasComplexas from '../assets/capa-silabas-complexas.js'
import capaSilabasSimples from '../assets/capa-silabas-simples.js'
import capaVogais from '../assets/capa-vogais.js'
</script>

<template>
<section>
  <div class="wrap">
    <span class="eyebrow">O que vem no kit</span>
    <h2>Uma trilha completa, na ordem certa</h2>
    <p class="lead">Não é uma pilha de folhas soltas: é uma <strong>trilha completa em 3 cadernos + bônus</strong>, na sequência em que a alfabetização acontece, prontos para imprimir.</p>
    <div class="kit-grid">
      <article class="kit-card">
        <img :src="capaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora para imprimir">
        <div class="kit-body">
          <span class="tag tag-yellow">Passo 1</span>
          <h3>Coordenação Motora</h3>
          <p>Atividades de traçados, desenho, pintura e recorte para crianças de 3 a 6 anos: preparar a mão, firmar o lápis e dar controle ao movimento — a base física para depois traçar as letras com segurança e sem cansar.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="capaVogais" alt="Capa do Caderno das Vogais">
        <div class="kit-body">
          <span class="tag tag-coral">Passo 2 · com gabarito</span>
          <h3>Caderno das Vogais</h3>
          <p>Com a mão preparada, é a vez das vogais: reconhecimento, traçado guiado e atividades variadas com A, E, I, O, U — maiúsculas e minúsculas, ligando cada vogal ao som e à figura. O gabarito acompanha, para você conferir sem esforço.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="capaSilabasSimples" alt="Capa do Caderno de Sílabas Simples">
        <div class="kit-body">
          <span class="tag tag-teal">Passo 3</span>
          <h3>Caderno de Sílabas Simples</h3>
          <p>Com as vogais firmes, as famílias silábicas uma a uma: formar as sílabas, treinar a escrita, montar palavras, caça-palavras e leitura de pequenos textos com perguntas de compreensão.</p>
        </div>
      </article>
    </div>
    <div class="bonus">
      <img :src="capaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit, com duas crianças lendo um livro" loading="lazy">
      <div>
        <span class="tag">Bônus incluído</span>
        <h3>Caderno de Sílabas Complexas</h3>
        <p>Quando as sílabas simples estiverem firmes, o próximo passo já está na sua mão: <strong>CH, LH, NH, BR</strong> e os outros encontros que aparecem nas palavras de verdade, com atividades de <strong>leitura, escrita e formação de palavras</strong>. É o caderno que fecha a trilha — incluído no kit, <strong>sem custo extra</strong>, para você não precisar procurar outro material quando seu filho ou sua turma avançar.</p>
        <ul class="checklist">
          <li>O passo seguinte da trilha, logo depois das sílabas simples</li>
          <li>Incluído no kit, sem pagar nada a mais por ele</li>
        </ul>
      </div>
    </div>
  </div>
</section>
</template>
