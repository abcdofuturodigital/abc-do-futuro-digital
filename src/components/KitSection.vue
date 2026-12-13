<script setup>
import CapaCoordenacaoMotora from '../assets/capa-coordenacao-motora.js'
import CapaVogais from '../assets/capa-vogais.js'
import CapaSilabasSimples from '../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../assets/capa-livro-colorir.js'
</script>

<template>
  <section>
    <div class="wrap">
      <span class="kicker">O que está incluído</span>
      <h2>3 cadernos + 2 bônus, uma trilha só</h2>
      <p class="lead">Cada caderno prepara o seguinte — e os dois bônus entram sem custo extra. Você recebe tudo em PDF, pronto para imprimir.</p>
      <div class="kit-grid">
        <article class="kit-card">
          <img :src="CapaCoordenacaoMotora" alt="Capa do Caderno de Coordenação Motora para imprimir" loading="lazy">
          <div class="kit-body">
            <span class="tag">Passo 1</span>
            <h3>Coordenação Motora</h3>
            <p>Traçados, desenho, pintura e recorte para preparar a mão e firmar o lápis — a base para traçar as letras com segurança.</p>
          </div>
        </article>
        <article class="kit-card">
          <img :src="CapaVogais" alt="Capa do Caderno das Vogais" loading="lazy">
          <div class="kit-body">
            <span class="tag">Passo 2 · com gabarito</span>
            <h3>Caderno das Vogais</h3>
            <p>Reconhecimento e traçado guiado de A, E, I, O, U, maiúsculas e minúsculas, ligando cada vogal ao som e à figura. Gabarito incluído.</p>
          </div>
        </article>
        <article class="kit-card">
          <img :src="CapaSilabasSimples" alt="Capa do Caderno de Sílabas Simples" loading="lazy">
          <div class="kit-body">
            <span class="tag">Passo 3</span>
            <h3>Sílabas Simples</h3>
            <p>Famílias silábicas uma a uma: formar sílabas, treinar a escrita, montar palavras e ler pequenos textos com compreensão.</p>
          </div>
        </article>
        <article class="kit-card">
          <img :src="CapaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit" loading="lazy">
          <div class="kit-body">
            <span class="tag tag-bonus">Bônus incluído</span>
            <h3>Sílabas Complexas</h3>
            <p>CH, LH, NH, BR e os outros encontros das palavras de verdade, com leitura, escrita e formação de palavras — sem custo extra.</p>
          </div>
        </article>
        <article class="kit-card">
          <img :src="CapaLivroColorir" alt="Capa do Livro de Colorir Animais da Fazenda, bônus do kit" loading="lazy">
          <div class="kit-body">
            <span class="tag tag-bonus">Bônus incluído</span>
            <h3>Livro de Colorir Animais da Fazenda</h3>
            <p>A diversão das férias que também treina a mão: animais da fazenda com o nome de cada um para colorir, reforçando a coordenação motora fina sem parecer estudo.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
