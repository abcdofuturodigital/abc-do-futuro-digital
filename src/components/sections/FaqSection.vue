<template>
<section class="faq-sec">
  <div class="wrap">
    <div style="text-align:center">
      <h2>Perguntas frequentes</h2>
    </div>
    <div class="faq">
      <details>
        <summary>Como eu recebo o material?</summary>
        <p>Após a confirmação da compra, os PDFs dos 3 cadernos e dos 2 bônus são enviados para o seu e-mail.</p>
      </details>
      <details>
        <summary>Serve para qual idade ou ano?</summary>
        <p>Para crianças em fase de alfabetização: Educação Infantil e primeiros anos do Ensino Fundamental, inclusive em atividades de reforço.</p>
      </details>
      <details>
        <summary>E se meu filho já conhece as vogais?</summary>
        <p>O kit também trabalha coordenação motora, sílabas simples, sílabas complexas e outras habilidades da alfabetização.</p>
      </details>
      <details>
        <summary>E se eu não gostar?</summary>
        <p>Você tem 7 dias de garantia. Se não ficar satisfeito, pode solicitar o reembolso integral dentro desse prazo.</p>
      </details>
    </div>
  </div>
</section>
</template>

<style scoped>
.faq-sec {
  background:var(--white)
}
.faq-sec>.wrap>div:first-child {
  text-align:center
}
.faq {
  max-width:740px;
  margin:26px auto 0
}
details {
  background:var(--cream);
  border:1px solid var(--line);
  border-radius:14px;
  margin-bottom:11px;
  overflow:hidden
}
summary {
  cursor:pointer;
  font-weight:800;
  font-size:1.05rem;
  padding:17px 20px;
  list-style:none;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  min-height:56px;
  color:var(--navy)
}
summary::-webkit-details-marker {
  display:none
}
summary::after {
  content:"+";
  font-size:1.45rem;
  color:var(--orange-text);
  flex:none;
  line-height:1
}
details[open] summary::after {
  content:"–"
}
details p {
  padding:0 20px 18px;
  color:var(--muted);
  font-weight:600
}
details a {
  color:var(--orange-text);
  font-weight:800
}
@media(min-width:861px) {
  .faq {
    max-width:880px;
    margin-left:auto;
    margin-right:auto
  }
}
</style>
