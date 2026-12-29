<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>();
const missing = computed(() => props.error?.statusCode === 404);
useHead({ title: 'Página no encontrada' });
</script>

<template>
  <Aviso>
    <h1>{{ missing ? 'Esta página no está en el álbum.' : 'Algo salió mal.' }}</h1>
    <p>{{ missing ? 'Puede que el enlace esté incompleto o que ya no exista.' : 'Inténtalo de nuevo en unos minutos.' }}</p>
    <a class="button" href="/">Ir al inicio</a>
  </Aviso>
</template>
