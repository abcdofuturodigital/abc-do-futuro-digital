<template>
<section class="guarantee">
  <div class="wrap">
    <div class="guarantee-seal"><div><div class="guarantee-label">Garantia de</div><div class="guarantee-value">7 dias</div></div></div>
  </div>
</section>
</template>

<style scoped>
.guarantee {
  background:var(--color-bg-primary);
  text-align:center
}
.guarantee-seal {
  margin:0 auto;
  width:140px;
  height:140px;
  border-radius:50%;
  background:var(--navy);
  border:4px solid var(--orange);
  color:#fff;
  display:grid;
  place-items:center;
  text-align:center;
  flex:none
}
.guarantee-seal .guarantee-value {
  font-family:"Baloo 2","Plus Jakarta Sans",sans-serif;
  font-weight:800;
  font-size:1.9rem;
  line-height:1.05;
  color:#fff
}
.guarantee-seal .guarantee-label {
  font-weight:800;
  font-size:.76rem;
  text-transform:uppercase;
  letter-spacing:.06em;
  color:#FFB25E
}
@media(min-width:861px) {
  .guarantee {
    padding:30px 0
  }
}
</style>
