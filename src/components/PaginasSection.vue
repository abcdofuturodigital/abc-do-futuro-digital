<script setup>
import PaginaCoordenacaoTracos from '../assets/pagina-coordenacao-tracos.js'
import PaginaVogalTracado from '../assets/pagina-vogal-tracado.js'
import PaginaVogaisQuebraCabeca from '../assets/pagina-vogais-quebra-cabeca.js'
import PaginaSilabasFamiliaC from '../assets/pagina-silabas-familia-c.js'
import PaginaLeituraGatoPato from '../assets/pagina-leitura-gato-pato.js'
import PaginaComplexasCCh from '../assets/pagina-complexas-c-ch.js'
import PaginaColorirCavalo from '../assets/pagina-colorir-cavalo.js'
import PaginaColorirPavao from '../assets/pagina-colorir-pavao.js'
</script>

<template>
  <section class="dentro">
    <div class="wrap">
      <span class="kicker">Por dentro do material</span>
      <h2>Páginas reais, do jeito que chegam para você</h2>
      <p class="lead">Folhas limpas, enunciado claro e espaço de sobra para responder — feitas para imprimir em casa ou na escola.</p>
      <div class="pages">
        <figure class="page">
          <img :src="PaginaCoordenacaoTracos" alt="Página de traços do Caderno de Coordenação Motora, com pontilhados para cobrir" loading="lazy">
          <figcaption>Coordenação Motora<span>Pontilhados graduais, do guiado ao traço livre</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaVogalTracado" alt="Página de atividades com a vogal A: traçado pontilhado e figuras para pintar" loading="lazy">
          <figcaption>Traçado da vogal<span>Direção do traço e espaço para escrever sozinho</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaVogaisQuebraCabeca" alt="Página do quebra-cabeça das vogais para recortar e associar vogal e imagem" loading="lazy">
          <figcaption>Quebra-cabeça das vogais<span>Recortar e associar cada vogal à imagem</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaSilabasFamiliaC" alt="Página da família do C: formar sílabas CA, CE, CI, CO, CU e escrever o nome das figuras" loading="lazy">
          <figcaption>Famílias silábicas<span>Formar, treinar e aplicar a sílaba em palavras</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaLeituraGatoPato" alt="Página de leitura de pequeno texto, com perguntas de compreensão" loading="lazy">
          <figcaption>Primeiras leituras<span>Pequenos textos com perguntas de compreensão</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaComplexasCCh" alt="Página do bônus Sílabas Complexas: completar palavras com C ou CH pelas pistas" loading="lazy">
          <figcaption>Bônus: Sílabas Complexas<span>Completar com C ou CH e produzir frases</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaColorirCavalo" alt="Página do Livro de Colorir: cavalo e a palavra CAVALO para colorir" loading="lazy">
          <figcaption>Bônus: Livro de Colorir<span>Animal e nome para colorir, com modelo colorido</span></figcaption>
        </figure>
        <figure class="page">
          <img :src="PaginaColorirPavao" alt="Página do Livro de Colorir: pavão e a palavra PAVÃO para colorir" loading="lazy">
          <figcaption>Animais da fazenda<span>Desenhos grandes, fáceis de pintar</span></figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
