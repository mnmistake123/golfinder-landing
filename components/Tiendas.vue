<script setup lang="ts">
// Los botones de las tiendas que ya existen, o "muy pronto" si no hay ninguna.
import { site } from '~/site.config';
const { ios, android } = site.stores;
</script>

<template>
  <p v-if="!ios && !android" class="soon">Muy pronto en iPhone y Android</p>
  <div v-else class="stores">
    <a v-if="ios" class="button" :href="ios">Descargar para iPhone</a>
    <a v-if="android" class="button" :href="android">Descargar para Android</a>
  </div>
</template>

<style scoped>
.soon { font-weight: 700; }
.stores { display: flex; flex-wrap: wrap; gap: 12px; }
</style>
