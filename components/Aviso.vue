<script setup lang="ts">
// Página de un solo mensaje: el espacio libre y, al lado, qué hacer.
</script>

<template>
  <div class="page">
    <header class="wrap"><a href="/" class="home"><Logo /></a></header>
    <main class="wrap">
      <div class="art" aria-hidden="true">
        <Cromo name="Caro" photo="caro" :tilt="-7" />
        <Cromo name="Mateo" photo="mateo" :tilt="6" />
        <CupoLibre />
      </div>
      <div class="words"><slot /></div>
    </main>
    <Pie />
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; min-height: 100svh; }
header { width: 100%; padding-block: 18px; }
.home { display: inline-block; }
.home img { width: 96px; }
main {
  display: grid;
  flex: 1;
  align-content: center;
  align-items: center;
  gap: 28px;
  width: 100%;
  padding-block: 12px 48px;
}
.art { position: relative; width: min(74vw, 290px); aspect-ratio: 290 / 190; margin-inline: auto; }
.art > * { position: absolute; width: 41%; }
.art > :nth-child(1) { left: 0; top: 6%; }
.art > :nth-child(2) { right: 0; top: 8%; }
.art > :nth-child(3) { left: 29.5%; top: 14%; background: var(--papel); }
.art > :nth-child(2) :deep(.name) { text-align: right; }
.words { display: grid; justify-items: start; gap: 18px; max-width: 560px; }
.words :deep(h1) { font-size: clamp(32px, 9vw, 56px); }
.words :deep(.button) { width: 100%; }
@media (min-width: 860px) {
  main { grid-template-columns: 1fr 1fr; gap: 72px; }
  .art { width: 100%; max-width: 520px; }
  .words :deep(.button) { width: auto; }
}
</style>
