<script setup lang="ts">
import { site } from '~/site.config';
const { showLegal } = useRuntimeConfig().public;
const year = new Date().getFullYear();
</script>

<template>
  <footer class="wrap">
    <p>© {{ year }} {{ site.name }}. Solo para mayores de 18 años.</p>
    <p>Las personas de las fotos son inventadas: las creamos con inteligencia artificial.</p>
    <p v-if="showLegal" class="legal">
      <NuxtLink to="/privacidad">Política de privacidad</NuxtLink>
      <NuxtLink to="/eliminar-cuenta">Eliminar tu cuenta</NuxtLink>
    </p>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 32px;
  width: 100%;
  padding-block: 28px 36px;
  font-size: 15px;
}
.legal { display: flex; flex-wrap: wrap; gap: 0 24px; }
.legal a { display: inline-flex; align-items: center; min-height: 44px; }
</style>
