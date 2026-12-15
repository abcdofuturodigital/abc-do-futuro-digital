<script setup>
import MathPage1stGradeMentalCalculation from '../../../assets/math-page-1st-grade-mental-calculation.js'
import MathPage2ndGradeGeometricSolids from '../../../assets/math-page-2nd-grade-geometric-solids.js'
import MathPage2ndGradeNumberChart from '../../../assets/math-page-2nd-grade-number-chart.js'
import MathPage3rdGradeGridPaper from '../../../assets/math-page-3rd-grade-grid-paper.js'
import MathPage3rdGradeFractions from '../../../assets/math-page-3rd-grade-fractions.js'
import MathPage4thGradeMultiples from '../../../assets/math-page-4th-grade-multiples.js'
import MathPage5thGradeDivision from '../../../assets/math-page-5th-grade-division.js'
import MathPage5thGradeFractionDecimalPercentage from '../../../assets/math-page-5th-grade-fraction-decimal-percentage.js'
</script>

<template>
<section class="preview-section">
  <div class="wrap">
    <span class="kicker">Por dentro do material</span>
    <h2>Páginas reais, do jeito que chegam para você</h2>
    <div class="pages">
      <figure class="page">
        <img :src="MathPage1stGradeMentalCalculation" alt="Página de atividade de Matemática 1º ano: Cálculo Mental" loading="lazy">
        <figcaption>Matemática 1º ano — Cálculo Mental</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage2ndGradeGeometricSolids" alt="Página de atividade de Matemática 2º ano: Sólidos Geométricos" loading="lazy">
        <figcaption>Matemática 2º ano — Sólidos Geométricos</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage2ndGradeNumberChart" alt="Página de atividade de Matemática 2º ano: Quadro Numérico" loading="lazy">
        <figcaption>Matemática 2º ano — Quadro Numérico</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage3rdGradeGridPaper" alt="Página de atividade de Matemática 3º ano: Malha Quadriculada" loading="lazy">
        <figcaption>Matemática 3º ano — Malha Quadriculada</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage3rdGradeFractions" alt="Página de atividade de Matemática 3º ano: Frações" loading="lazy">
        <figcaption>Matemática 3º ano — Frações</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage4thGradeMultiples" alt="Página de atividade de Matemática 4º ano: Múltiplos" loading="lazy">
        <figcaption>Matemática 4º ano — Múltiplos</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage5thGradeDivision" alt="Página de atividade de Matemática 5º ano: Divisão" loading="lazy">
        <figcaption>Matemática 5º ano — Divisão</figcaption>
      </figure>
      <figure class="page">
        <img :src="MathPage5thGradeFractionDecimalPercentage" alt="Página de atividade de Matemática 5º ano: Fração, Decimal e Porcentagem" loading="lazy">
        <figcaption>Matemática 5º ano — Fração, Decimal e Porcentagem</figcaption>
      </figure>
    </div>
  </div>
</section>
</template>

<style scoped>
.preview-section {
  background:var(--white)
}
.pages {
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:14px;
  margin-top:26px
}
.page {
  background:var(--color-bg-primary);
  border:1px solid var(--navy-soft);
  border-radius:14px;
  padding:10px
}
.page img {
  border-radius:8px;
  width:100%
}
.page figcaption {
  font-weight:800;
  font-size:.92rem;
  padding:10px 4px 4px;
  color:var(--navy)
}
@media(max-width:860px) {
  .pages {
    grid-template-columns:1fr 1fr;
    gap:12px
  }
}
@media(min-width:861px) {
  .pages {
    display:flex;
    flex-wrap:wrap;
    justify-content:center;
    gap:16px
  }
  .page {
    flex:0 1 calc((100% - 32px)/3);
    padding:12px
  }
  .page img {
    width:100%;
    aspect-ratio:509/720;
    object-fit:cover;
    object-position:top center
  }
}
</style>
