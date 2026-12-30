<script setup lang="ts">
// La sección de organizadores en su propia dirección, para enviarla por WhatsApp.
import { site } from '~/site.config';

const title = `Arma el partido. ${site.name} te paga.`;
const description = `Buscamos organizadores en ${site.city}. Arma un partido, invita a tus amigos y ${site.name} te paga por cada partido que organices.`;
useHead({ title, link: [{ rel: 'canonical', href: `${site.url}/organiza` }] });
useSeoMeta({ description, ogTitle: title, ogDescription: description, ogUrl: `${site.url}/organiza` });
</script>

<template>
  <div>
    <header class="wrap">
      <a href="/" class="home"><Logo /></a>
      <a class="link" href="/">Conocer {{ site.name }}</a>
    </header>
    <main><Organiza page /></main>
    <Pie />
  </div>
</template>

<style scoped>
header { display: flex; align-items: center; justify-content: space-between; padding-block: 16px; }
.home { display: inline-block; }
.home img { width: 104px; }
main :deep(.organize) { padding-top: clamp(40px, 6vw, 80px); }
</style>
