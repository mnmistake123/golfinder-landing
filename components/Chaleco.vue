<script setup lang="ts">
// El chaleco: relleno para un jugador sin foto, solo el borde para un cupo libre.
defineProps<{ label?: string; free?: boolean }>();
</script>

<template>
  <svg viewBox="0 0 60 71" :class="{ outline: free }" aria-hidden="true">
    <path
      d="M13 2H22L30 22 38 2H47C47 14 50 20 58 24V66C58 68 57 69 55 69H5C3 69 2 68 2 66V24C10 20 13 14 13 2Z"
      stroke-width="3" />
    <text v-if="label" x="30" y="53" text-anchor="middle" :font-size="label.length > 1 ? 18 : 24">{{ label }}</text>
  </svg>
</template>

<style scoped>
path { fill: var(--tinta); stroke: var(--tinta); }
text { fill: #fff; font-family: var(--title); font-weight: 800; }
.outline path { fill: none; stroke: var(--tomate); }
.outline text { fill: var(--tomate); }
</style>
