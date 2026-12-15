<script setup>
import MathCover1stGrade from '../../../assets/math-cover-1st-grade.js'
import MathCover2ndGrade from '../../../assets/math-cover-2nd-grade.js'
import MathCover3rdGrade from '../../../assets/math-cover-3rd-grade.js'
import MathCover4thGrade from '../../../assets/math-cover-4th-grade.js'
import MathCover5thGrade from '../../../assets/math-cover-5th-grade.js'
</script>

<template>
<section class="kit">
  <div class="wrap">
    <span class="kicker">O que está incluído</span>
    <h2>5 cadernos completos, um para cada ano</h2>
    <p class="lead">Do 1º ao 5º ano do Ensino Fundamental, tudo em PDF, com gabarito e certificado incluídos.</p>
    <div class="kit-grid">
      <article class="kit-card">
        <img :src="MathCover1stGrade" alt="Capa do caderno Atividades de Matemática 1º ano para imprimir" loading="lazy">
        <div class="kit-body"><span class="tag">1º ano</span><h3>Matemática 1º ano</h3><p>Atividades de matemática do 1º ano, alinhadas à BNCC, prontas para imprimir. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="MathCover2ndGrade" alt="Capa do caderno Atividades de Matemática 2º ano para imprimir" loading="lazy">
        <div class="kit-body"><span class="tag">2º ano</span><h3>Matemática 2º ano</h3><p>Atividades de matemática do 2º ano, alinhadas à BNCC, prontas para imprimir. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="MathCover3rdGrade" alt="Capa do caderno Atividades de Matemática 3º ano para imprimir" loading="lazy">
        <div class="kit-body"><span class="tag">3º ano</span><h3>Matemática 3º ano</h3><p>Atividades de matemática do 3º ano, alinhadas à BNCC, prontas para imprimir. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="MathCover4thGrade" alt="Capa do caderno Atividades de Matemática 4º ano para imprimir" loading="lazy">
        <div class="kit-body"><span class="tag">4º ano</span><h3>Matemática 4º ano</h3><p>Atividades de matemática do 4º ano, alinhadas à BNCC, prontas para imprimir. Gabarito incluído.</p></div>
      </article>
      <article class="kit-card">
        <img :src="MathCover5thGrade" alt="Capa do caderno Atividades de Matemática 5º ano para imprimir" loading="lazy">
        <div class="kit-body"><span class="tag">5º ano</span><h3>Matemática 5º ano</h3><p>Atividades de matemática do 5º ano, alinhadas à BNCC, prontas para imprimir. Gabarito incluído.</p></div>
      </article>
    </div>
  </div>
</section>
</template>

<style scoped>
.kit {
  background:var(--color-bg-primary);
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
  border:1px solid var(--navy-soft);
  border-radius:var(--radius);
  overflow:hidden;
  display:flex;
  flex-direction:column;
  height:100%;
  box-shadow:0 4px 14px rgba(11,46,95,.07)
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
