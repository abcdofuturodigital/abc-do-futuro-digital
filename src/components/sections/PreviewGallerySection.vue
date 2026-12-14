<script setup>
import PaginaCoordenacaoTracos from '../../assets/pagina-coordenacao-tracos.js'
import PaginaVogalTracado from '../../assets/pagina-vogal-tracado.js'
import PaginaVogaisQuebraCabeca from '../../assets/pagina-vogais-quebra-cabeca.js'
import PaginaSilabasFamiliaC from '../../assets/pagina-silabas-familia-c.js'
import PaginaLeituraGatoPato from '../../assets/pagina-leitura-gato-pato.js'
import PaginaComplexasCCh from '../../assets/pagina-complexas-c-ch.js'
import PaginaColorirCavalo from '../../assets/pagina-colorir-cavalo.js'
import PaginaColorirVaca from '../../assets/pagina-colorir-vaca.js'
</script>

<template>
<section class="dentro">
  <div class="wrap">
    <span class="kicker">Por dentro do material</span>
    <h2>Páginas reais, do jeito que chegam para você</h2>
    <div class="pages">
      <figure class="page">
        <img :src="PaginaCoordenacaoTracos" alt="Página de traços do Caderno de Coordenação Motora, com pontilhados para cobrir" loading="lazy">
        <figcaption>Coordenação Motora</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaVogalTracado" alt="Página de atividades com a vogal A: traçado pontilhado e figuras para pintar" loading="lazy">
        <figcaption>Traçado das Vogais</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaVogaisQuebraCabeca" alt="Página do quebra-cabeça das vogais para recortar e associar vogal e imagem" loading="lazy">
        <figcaption>Quebra-cabeça das Vogais</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaSilabasFamiliaC" alt="Página da família do C: formar sílabas CA, CE, CI, CO, CU e escrever o nome das figuras" loading="lazy">
        <figcaption>Famílias Silábicas</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaLeituraGatoPato" alt="Página de leitura de pequeno texto, com perguntas de compreensão" loading="lazy">
        <figcaption>Primeiras Leituras</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaComplexasCCh" alt="Página do bônus Sílabas Complexas: completar palavras com C ou CH pelas pistas" loading="lazy">
        <figcaption>Sílabas Complexas</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaColorirCavalo" alt="Página do Livro de Colorir: cavalo e a palavra CAVALO para colorir" loading="lazy">
        <figcaption>Livro de Colorir</figcaption>
      </figure>
      <figure class="page">
        <img :src="PaginaColorirVaca" alt="Página do Livro de Colorir: vaca e a palavra VACA para colorir, com modelo colorido" loading="lazy">
        <figcaption>Animais da Fazenda</figcaption>
      </figure>
    </div>
  </div>
</section>
</template>
