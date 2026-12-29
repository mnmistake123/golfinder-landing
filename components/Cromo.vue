<script setup lang="ts">
// Un jugador. Sin foto lleva el chaleco con su inicial. Ocupa el ancho que le den.
const props = defineProps<{ name: string; photo?: string; tilt?: number; mine?: boolean }>();
const initial = computed(() => [...props.name][0]?.toLocaleUpperCase('es') ?? '');
</script>

<template>
  <div class="cromo" :style="{ rotate: `${tilt ?? 0}deg` }">
    <div class="paper" :class="{ mine }">
      <img v-if="photo" :src="`/cromos/${photo}.webp`" alt="" width="480" height="566">
      <div v-else class="bib"><Chaleco :label="initial" /></div>
      <p class="name">{{ name }}</p>
    </div>
  </div>
</template>

<style scoped>
.cromo { container-type: inline-size; }
.paper {
  padding: 5.5cqw 5.5cqw 0;
  border-radius: 4px;
  background: var(--papel);
  box-shadow: 0 3px 12px rgb(13 44 59 / 0.25);
}
.mine { box-shadow: 0 0 0 2px var(--tomate), 0 3px 12px rgb(13 44 59 / 0.25); }
img, .bib { width: 100%; aspect-ratio: 480 / 566; height: auto; object-fit: cover; }
.bib { display: grid; place-items: center; background: var(--celeste); }
.bib svg { width: 66%; }
.name {
  overflow: hidden;
  height: 21cqw;
  font: 800 11.5cqw/21cqw var(--title);
  letter-spacing: -0.02em;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
