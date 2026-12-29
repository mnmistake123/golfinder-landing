<script setup lang="ts">
import { site } from '~/site.config';

const image = `${site.url}/compartir.jpg`;

useHead({
  htmlAttrs: { lang: 'es-EC' },
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/marca/icono.svg', type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', href: '/marca/icono-180.png' },
    { rel: 'preload', href: '/fonts/archivo-800.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
    { rel: 'preload', href: '/fonts/figtree-400.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
  ],
});
useSeoMeta({
  themeColor: '#BFE4EC',
  ogSiteName: site.name,
  ogType: 'website',
  ogLocale: 'es_EC',
  ogImage: image,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `Un álbum de cromos con un espacio libre y el logo de ${site.name}`,
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <NuxtPage />
</template>
