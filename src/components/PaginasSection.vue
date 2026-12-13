<script setup>
import paginaComplexasBrPrTr from '../assets/pagina-complexas-br-pr-tr.js'
import paginaComplexasCCh from '../assets/pagina-complexas-c-ch.js'
import paginaComplexasNh from '../assets/pagina-complexas-nh.js'
import paginaCoordenacaoDesenho from '../assets/pagina-coordenacao-desenho.js'
import paginaCoordenacaoTracos from '../assets/pagina-coordenacao-tracos.js'
import paginaLeituraGatoPato from '../assets/pagina-leitura-gato-pato.js'
import paginaSilabasFamiliaC from '../assets/pagina-silabas-familia-c.js'
import paginaVogaisQuebraCabeca from '../assets/pagina-vogais-quebra-cabeca.js'
import paginaVogalTracado from '../assets/pagina-vogal-tracado.js'
</script>

<template>
<section class="dentro">
  <div class="wrap">
    <span class="eyebrow">Por dentro do material</span>
    <h2>Páginas reais, do jeito que chegam para você</h2>
    <p class="lead">Folhas limpas, com enunciado claro e espaço de sobra para a criança responder — pensadas para imprimir em casa ou na escola.</p>
    <div class="pages">
      <figure class="page">
        <img :src="paginaCoordenacaoTracos" alt="Página de traços inclinados do Caderno de Coordenação Motora, com pontilhados para cobrir" loading="lazy">
        <figcaption>Coordenação Motora: traços<span>Pontilhados graduais, do guiado ao traço livre</span></figcaption>
      </figure>
      <figure class="page">
        <img :src="paginaCoordenacaoDesenho" alt="Página de desenho espelhado do Caderno de Coordenação Motora, para completar a metade das figuras" loading="lazy">
        <figcaption>Coordenação Motora: desenho<span>Completar a metade que falta, com atenção e controle</span></figcaption>
      </figure>
      <figure class="page">
        <img :src="paginaVogalTracado" alt="Página de atividades com a vogal A: traçado pontilhado e figuras para pintar" loading="lazy">
        <figcaption>Traçado guiado da vogal<span>Pontilhado com direção do traço e espaço para escrever sozinho</span></figcaption>
      </figure>
      <figure class="page">
        <img :src="paginaVogaisQuebraCabeca" alt="Página do quebra-cabeça das vogais para recortar e juntar vogal e imagem" loading="lazy">
        <figcaption>Quebra-cabeça das vogais<span>Recortar e associar cada vogal à imagem correspondente</span></figcaption>
      </figure>
      <figure class="page">
        <img :src="paginaSilabasFamiliaC" alt="Página da família do C: formar sílabas CA, CE, CI, CO, CU e escrever o nome das figuras" loading="lazy">
        <figcaption>Famílias silábicas<span>Formar, treinar e aplicar a sílaba em palavras</span></figcaption>
      </figure>
      <figure class="page">
        <img :src="paginaLeituraGatoPato" alt="Página de leitura do pequeno texto O gato e o pato, com perguntas de compreensão" loading="lazy">
        <figcaption>Primeiras leituras<span>Pequenos textos com perguntas para conferir a compreensão</span></figcaption>
      </figure>
      <figure class="page page-bonus">
        <img :src="paginaComplexasCCh" alt="Página do bônus Sílabas Complexas: atividade C ou CH, completar palavras pelas pistas e produzir uma frase" loading="lazy">
        <figcaption>Bônus: Sílabas Complexas<span>Completar com C ou CH pelas pistas e produzir frases</span></figcaption>
      </figure>
      <figure class="page page-bonus">
        <img :src="paginaComplexasNh" alt="Página do bônus Sílabas Complexas, O mapa das sílabas com NH: ler e comparar palavras e classificá-las em dissílabas, trissílabas e polissílabas" loading="lazy">
        <figcaption>Bônus: o mapa das sílabas com NH<span>Ler, comparar e classificar as palavras pelo número de sílabas</span></figcaption>
      </figure>
      <figure class="page page-bonus">
        <img :src="paginaComplexasBrPrTr" alt="Página do bônus Sílabas Complexas, Cada palavra em seu grupo: organizar palavras com BR, PR e TR em colunas e resolver as pistas" loading="lazy">
        <figcaption>Bônus: cada palavra em seu grupo<span>Organizar as palavras com BR, PR e TR e resolver as pistas</span></figcaption>
      </figure>
    </div>
  </div>
</section>
</template>
