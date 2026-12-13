<script setup>
import CapaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import CapaVogais from '../assets/capa-vogais.js'
import CapaSilabasSimples from '../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../assets/capa-livro-colorir.js'
</script>

<template>
<section class="kit">
  <div class="wrap">
    <span class="kicker">O que está incluído</span>
    <h2>3 cadernos + 2 bônus, uma trilha só</h2>
    <p class="lead">Cada caderno prepara o seguinte — e os 2 bônus entram sem custo extra, tudo em PDF.</p>
    <div class="kit-grid">
      <article class="kit-card">
        <img :src="CapaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora para imprimir" loading="lazy">
        <div class="kit-body">
          <span class="tag">Passo 1</span>
          <h3>Coordenação Motora</h3>
          <p>Traçados, desenho, pintura e recorte para preparar a mão e firmar o lápis.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="CapaVogais" alt="Capa do Caderno das Vogais" loading="lazy">
        <div class="kit-body">
          <span class="tag">Passo 2</span>
          <h3>Caderno das Vogais</h3>
          <p>Reconhecimento e traçado guiado de A, E, I, O, U, ligando vogal, som e figura. Gabarito incluído.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="CapaSilabasSimples" alt="Capa do Caderno de Sílabas Simples" loading="lazy">
        <div class="kit-body">
          <span class="tag">Passo 3</span>
          <h3>Sílabas Simples</h3>
          <p>Famílias silábicas uma a uma: formar sílabas, montar palavras e ler pequenos textos. Gabarito incluído.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="CapaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit" loading="lazy">
        <div class="kit-body">
          <span class="tag tag-bonus">Bônus incluído</span>
          <h3>Sílabas Complexas</h3>
          <p>CH, LH, NH, BR e os outros encontros das palavras de verdade, com atividades de leitura e escrita. Gabarito incluído.</p>
        </div>
      </article>
      <article class="kit-card">
        <img :src="CapaLivroColorir" alt="Capa do Livro de Colorir Animais da Fazenda, bônus do kit" loading="lazy">
        <div class="kit-body">
          <span class="tag tag-bonus">Bônus incluído</span>
          <h3>Livro de Colorir</h3>
          <p>Uma atividade leve e divertida com animais da fazenda e seus nomes para colorir, que também estimula a coordenação motora fina.</p>
        </div>
      </article>
    </div>
  </div>
</section>
</template>
