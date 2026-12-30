<script setup lang="ts">
// La página detrás de cada partido compartido desde la app:
// /redirection?id=<partido>. Las versiones instaladas usan esta dirección.
import { site } from '~/site.config';

// Sin og:url a propósito: perdería el id del partido al compartir.
const title = `¡${site.name}, juguemos! Te invitaron a un partido`;
const description = `Abre el enlace en tu teléfono para ver el partido en ${site.name}.`;
useHead({ title });
useSeoMeta({ description, ogTitle: title, ogDescription: description, robots: 'noindex' });

type Device = 'ios' | 'android' | 'computer';
const state = ref<'loading' | 'opening' | 'ready' | 'invalid'>('loading');
const device = ref<Device>('computer');
const link = ref('');
// Alguien pasa su cupo, ya pagado: /redirection?id=<partido>&cupo=<código>.
const passed = ref(false);
const heading = computed(() => (passed.value ? 'Te pasaron un cupo.' : 'Te invitaron a un partido.'));
const copied = ref('');

const storeName = computed(() => (device.value === 'ios' ? 'App Store' : 'Google Play'));
const store = computed(() => (device.value === 'computer' ? '' : site.stores[device.value]));
const testing = computed(() => (device.value === 'computer' ? '' : site.testing[device.value]));

function findDevice(): Device {
  const { userAgent, maxTouchPoints } = navigator;
  if (/android/i.test(userAgent)) return 'android';
  // Un iPad se presenta como una Mac, pero tiene pantalla táctil.
  if (/iphone|ipad|ipod/i.test(userAgent) || (/macintosh/i.test(userAgent) && maxTouchPoints > 1)) return 'ios';
  return 'computer';
}

onMounted(() => {
  const query = new URLSearchParams(location.search);
  const id = query.get('id') ?? '';
  const spot = query.get('cupo') ?? '';
  // Solo letras, números, guion y guion bajo: nada más entra en el enlace.
  if (!/^[\w-]{1,64}$/.test(id) || id === 'undefined' || id === 'null') {
    state.value = 'invalid';
    return;
  }
  passed.value = /^[\w-]{1,64}$/.test(spot);
  link.value = site.matchLink + id + (passed.value ? `?cupo=${spot}` : '');
  device.value = findDevice();
  if (device.value === 'computer') {
    state.value = 'ready';
    return;
  }
  state.value = 'opening';
  location.href = link.value;
  setTimeout(() => (state.value = 'ready'), 1500);
});

async function copy() {
  try {
    await navigator.clipboard.writeText(location.href);
    copied.value = 'Enlace copiado.';
  } catch {
    copied.value = 'No pudimos copiarlo. Copia la dirección de esta página.';
  }
}
</script>

<template>
  <Aviso>
    <template v-if="state === 'invalid'">
      <h1>A este enlace le falta el partido.</h1>
      <p>Puede que se haya cortado al copiarlo. Pide que te lo envíen otra vez desde la app.</p>
      <a class="button" href="/">Conocer {{ site.name }}</a>
    </template>

    <template v-else-if="state === 'ready' && device === 'computer'">
      <h1>{{ heading }}</h1>
      <p v-if="passed">Ya está pagado: solo tienes que tomarlo en la app.</p>
      <p>Los partidos se abren en la app. Abre este mismo enlace en tu teléfono.</p>
      <button class="button" type="button" @click="copy">Copiar enlace</button>
      <p v-if="copied" role="status">{{ copied }}</p>
      <a class="link" href="/">Conocer {{ site.name }}</a>
    </template>

    <template v-else>
      <h1>{{ state === 'ready' ? heading : 'Abriendo el partido…' }}</h1>
      <p v-if="passed">Ya está pagado: solo tienes que tomarlo en la app.</p>
      <a v-if="link" class="button" :href="link">Abrir en {{ site.name }}</a>
      <div v-if="state === 'ready'" class="get">
        <h2>¿No se abrió?</h2>
        <template v-if="store">
          <p>Instala {{ site.name }} y vuelve a tocar el enlace del partido.</p>
          <a class="button quiet" :href="store">Ir a {{ storeName }}</a>
        </template>
        <template v-else-if="testing">
          <p>Quizá te falta la app. {{ site.name }} está en pruebas: instálala y vuelve a tocar el enlace del partido.</p>
          <a class="button quiet" :href="testing">
            {{ device === 'ios' ? 'Instalar con TestFlight' : 'Instalar con Google Play' }}
          </a>
          <p v-if="device === 'android'">En Google Play solo funciona si tu correo está en la lista de prueba.</p>
        </template>
        <template v-else>
          <p>
            Quizá te falta la app. {{ site.name }} está en pruebas y todavía no aparece en {{ storeName }}.
          </p>
          <p>¿Te invitaron a probarla? Instálala con tu invitación y vuelve a tocar el enlace del partido.</p>
          <a class="link" href="/">Conocer {{ site.name }}</a>
        </template>
      </div>
      <noscript><p>Activa JavaScript en tu navegador para abrir el partido.</p></noscript>
    </template>
  </Aviso>
</template>

<style scoped>
.get { display: grid; justify-items: start; gap: 12px; width: 100%; padding: 20px; border-radius: 6px; background: var(--papel); }
h2 { font-size: 21px; }
</style>
