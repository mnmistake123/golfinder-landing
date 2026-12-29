<script setup lang="ts">
// Un espacio libre del álbum. El borde punteado significa eso y nada más.
withDefaults(defineProps<{ label?: string }>(), { label: 'Tú' });
</script>

<template>
  <div class="free"><Chaleco free :label="label" /></div>
</template>

<style scoped>
.free {
  display: grid;
  place-items: center;
  aspect-ratio: 100 / 131;
  border: 3px dashed var(--tomate);
  border-radius: 5px;
  background: rgb(247 251 252 / 0.6);
}
svg { width: 62%; }
</style>
