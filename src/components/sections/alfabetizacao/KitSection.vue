<script setup>
import CapaCoordenacaoMotora from '../../../assets/capa-coordenacao-motora.js'
import CapaVogais from '../../../assets/capa-vogais.js'
import CapaSilabasSimples from '../../../assets/capa-silabas-simples.js'
import CapaSilabasComplexas from '../../../assets/capa-silabas-complexas.js'
import CapaLivroColorir from '../../../assets/capa-livro-colorir.js'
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
        <div class="kit-body"><span class="tag">Passo 1</span><h3>Coordenação Motora</h3><p>Traçados, desenho, pintura e recorte para preparar a mão e firmar o lápis.</p></div>
      </article>
      <article class="kit-card">
        <img :src="CapaVogais" alt="Capa do Caderno das Vogais" loading="lazy">
        <div class="kit-body"><span class="tag">Passo 2</span><h3>Caderno das Vogais</h3><p>Reconhecimento e traçado guiado de A, E, I, O, U, ligando vogal, som e figura. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="CapaSilabasSimples" alt="Capa do Caderno de Sílabas Simples" loading="lazy">
        <div class="kit-body"><span class="tag">Passo 3</span><h3>Sílabas Simples</h3><p>Famílias silábicas uma a uma: formar sílabas, montar palavras e ler pequenos textos. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="CapaSilabasComplexas" alt="Capa do Caderno de Sílabas Complexas, bônus do kit" loading="lazy">
        <div class="kit-body"><span class="tag tag-bonus">Bônus incluído</span><h3>Sílabas Complexas</h3><p>CH, LH, NH, BR e os outros encontros das palavras de verdade, com atividades de leitura e escrita. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="CapaLivroColorir" alt="Capa do Livro de Colorir Animais da Fazenda, bônus do kit" loading="lazy">
        <div class="kit-body"><span class="tag tag-bonus">Bônus incluído</span><h3>Livro de Colorir</h3><p>Uma atividade leve e divertida com animais da fazenda e seus nomes para colorir, que também estimula a coordenação motora fina.</p></div>
      </article>
    </div>
  </div>
</section>
</template>

<style scoped>
.kit {
  background:var(--cream);
  padding-top:6px
}
.kit-grid {
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:12px;
  margin-top:26px
}
.kit-card {
  background:var(--white);
  border:1px solid var(--line);
  border-radius:var(--radius);
  overflow:hidden;
  display:flex;
  flex-direction:column;
  height:100%;
  box-shadow:0 4px 14px rgba(11,46,95,.07)
}
.kit-card:nth-child(4) {
  border-top:5px solid var(--navy)
}
.kit-card:nth-child(5) {
  border-top:5px solid var(--orange)
}
.kit-card>img {
  width:100%;
  height:auto
}
.kit-body {
  padding:16px;
  display:flex;
  flex-direction:column;
  gap:7px;
  flex:1
}
.tag {
  align-self:flex-start;
  white-space:nowrap;
  font-size:.74rem;
  font-weight:800;
  text-transform:uppercase;
  letter-spacing:.05em;
  padding:3px 11px;
  border-radius:999px;
  background:var(--navy-soft);
  color:var(--navy)
}
.tag-bonus {
  background:var(--orange-soft);
  color:var(--orange-text)
}
.kit-body h3 {
  font-size:1.12rem;
  min-height:2.36em
}
.kit-body p {
  color:var(--muted);
  font-weight:600;
  font-size:.94rem
}
@media(max-width:860px) {
  .kit-grid {
    grid-template-columns:1fr;
    gap:14px
  }
  .kit-card {
    flex-direction:row
  }
  .kit-body h3 {
    min-height:0
  }
  .kit-card>img {
    width:118px;
    flex:none;
    align-self:flex-start
  }
}
@media(min-width:861px) {
  .kit-grid {
    grid-template-columns:repeat(5,minmax(0,1fr));
    gap:14px;
    align-items:stretch
  }
  .kit-card {
    height:100%
  }
  .kit-card>img {
    width:100%;
    aspect-ratio:509/720;
    object-fit:cover;
    object-position:top center
  }
}
</style>
