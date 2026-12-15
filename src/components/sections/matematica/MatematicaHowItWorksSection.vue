<template>
<section class="how-it-works">
  <div class="wrap">
    <h2>Como funciona</h2>
    <div class="steps">
      <div class="step">
        <div class="step-number">1</div>
        <h3>Garanta o seu material</h3>
      </div>
      <div class="step">
        <div class="step-number">2</div>
        <h3>Receba os PDFs por e-mail</h3>
      </div>
      <div class="step">
        <div class="step-number">3</div>
        <h3>Imprima e aplique</h3>
      </div>
    </div>
  </div>
</section>
</template>

<style scoped>
.how-it-works {
  background:var(--color-bg-primary)
}
.steps {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:16px;
  margin-top:26px
}
.step {
  background:var(--white);
  border:1px solid var(--navy-soft);
  border-radius:var(--radius);
  padding:24px
}
.step .step-number {
  font-size:1.05rem;
  font-weight:800;
  width:42px;
  height:42px;
  border-radius:50%;
  background:var(--orange);
  color:#fff;
  display:grid;
  place-items:center;
  margin-bottom:13px
}
.step h3 {
  font-size:1.12rem
}
@media(max-width:860px) {
  .steps {
    grid-template-columns:1fr
  }
}
@media(min-width:861px) {
  .steps {
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:16px;
    align-items:stretch
  }
  .step {
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    text-align:center;
    padding:22px 24px
  }
  .step .step-number {
    margin-bottom:10px
  }
}
</style>
