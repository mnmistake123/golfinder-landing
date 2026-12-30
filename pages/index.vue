<script setup lang="ts">
import { site } from '~/site.config';

const title = `${site.name}: encuentra un partido, paga tu cupo y juega`;
const description = `Faltas tú. ${site.name} te junta con gente para jugar cerca de ti. Muy pronto en iPhone y Android. Empezamos en ${site.city}.`;
useHead({ title, link: [{ rel: 'canonical', href: `${site.url}/` }] });
useSeoMeta({ description, ogTitle: title, ogDescription: description, ogUrl: `${site.url}/` });

const typed = ref('');
const name = ref(''); // el cromo ya pegado
const error = ref('');
const saving = ref(false);
const input = ref<HTMLInputElement>();
const album = ref<HTMLElement>();
const done = ref<HTMLElement>();

async function paste() {
  const first = typed.value.trim().split(/\s+/)[0] ?? '';
  if (!first) {
    error.value = 'Escribe tu nombre para pegar tu cromo.';
    input.value?.focus();
    return;
  }
  error.value = '';
  input.value?.blur();
  name.value = first[0]!.toLocaleUpperCase('es') + first.slice(1);
  await nextTick();
  done.value?.focus({ preventScroll: true });
  album.value?.scrollIntoView({ block: 'center' });
}

async function change() {
  name.value = '';
  await nextTick();
  input.value?.focus();
}

async function save() {
  if (saving.value) return;
  saving.value = true;
  error.value = '';
  try {
    const file = new File([await cromoImage(name.value)], 'mi-cromo.png', { type: 'image/png' });
    // En el teléfono se abre el menú de compartir; en la computadora se descarga.
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
    } else {
      const url = URL.createObjectURL(file);
      Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    }
  } catch (problem) {
    // Cerrar el menú de compartir también termina aquí.
    if ((problem as Error)?.name !== 'AbortError') error.value = 'No pudimos crear la imagen. Inténtalo de nuevo.';
  } finally {
    saving.value = false;
  }
}

const players = [
  { name: 'Dani', photo: 'dani', tilt: -5 },
  { name: 'Caro', photo: 'caro', tilt: 3 },
  { name: 'Andrés', photo: 'andres', tilt: -2 },
  { name: 'Lu', photo: 'lu', tilt: 4 },
  { name: 'Mateo', photo: 'mateo', tilt: 5 },
  { name: 'Sofi', tilt: -4 },
];

const rules = [
  { big: '18 o más.', text: `${site.name} es solo para mayores de edad.` },
  { big: 'Hasta 24 horas antes.', text: 'Si te sales después, recuperas tu saldo solo si el partido se llena o se cancela. También puedes pasar tu cupo a alguien.' },
  { big: 'Saldo, no dinero.', text: 'Si te sales a tiempo, tu pago queda como saldo en la app para otro partido. No hacemos devoluciones en dinero.' },
  { big: 'Si no se llena, no se juega.', text: 'Si unas horas antes no se ha pagado al menos el 80 % de los cupos, el partido se cancela y tu pago queda como saldo. Cada partido te dice cuántas horas.' },
];
</script>

<template>
  <div>
    <header class="wrap top">
      <Logo class="logo" />
      <nav>
        <a class="link how" href="#como-funciona">Cómo funciona</a>
        <a class="link" href="#organiza">Gana organizando</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <h1 :class="{ pasted: name }">{{ name ? 'Faltabas tú.' : 'Faltas tú.' }}</h1>
        <p class="lead">
          {{ site.name }} te junta con gente para jugar. Encuentra un partido cerca, paga tu cupo y llega a la cancha.
        </p>

        <div ref="album" class="album" aria-hidden="true">
          <Cromo v-for="(p, i) in players" :key="p.name" v-bind="p" :class="`p${i}`" />
          <div class="mine">
            <CupoLibre class="slot" @click="input?.focus()" />
            <Cromo v-if="name" :name="name" :tilt="-4" class="landed" />
          </div>
        </div>

        <div class="action">
          <form v-if="!name" novalidate @submit.prevent="paste">
            <label for="nombre">Tu nombre</label>
            <div class="row">
              <input
                id="nombre" ref="input" v-model="typed" type="text" maxlength="16" autocomplete="given-name"
                autocapitalize="words" enterkeyhint="done" :aria-invalid="!!error" aria-describedby="nota">
              <button class="button" type="submit">Pegar mi cromo</button>
            </div>
            <p id="nota" class="note" :class="{ error }" aria-live="polite">
              {{ error || 'Tu nombre no sale de tu navegador.' }}
            </p>
          </form>
          <div v-else ref="done" class="done" tabindex="-1">
            <p><strong>¡{{ site.name }}! Ya completamos.</strong> Ese cromo es tuyo, {{ name }}: compártelo con quien juega contigo.</p>
            <div class="row">
              <button class="button" type="button" @click="save">Guardar mi cromo</button>
              <button class="link" type="button" @click="change">Cambiar el nombre</button>
            </div>
            <p v-if="error" class="note error" role="alert">{{ error }}</p>
          </div>
          <Tiendas class="stores" />
        </div>
      </section>

      <section id="como-funciona" class="wrap steps">
        <h2>Cómo funciona</h2>
        <ol>
          <li>
            <div>
              <h3>Busca.</h3>
              <p>Elige tu ciudad y tu deporte. Mira cuándo se juega, cuánto cuesta y cuántos faltan.</p>
            </div>
            <figure>
              <div class="card">
                <div class="where">
                  <div class="court"><svg viewBox="0 0 92 92" aria-hidden="true"><path d="M10 20H82V72H10ZM46 20V72M10 34H22V58H10M82 34H70V58H82" /><circle cx="46" cy="46" r="9" /></svg></div>
                  <div>
                    <p class="title place">Cancha del barrio</p>
                    <p>Fútbol · $2.50</p>
                    <p>Hoy, 7:00 p. m.</p>
                    <p class="title open">Faltan 3</p>
                  </div>
                </div>
                <div class="minis" aria-hidden="true">
                  <span v-for="letter in 'DCALMSN'" :key="letter" class="mini title">{{ letter }}</span>
                  <span v-for="n in 3" :key="n" class="mini empty"><Chaleco free /></span>
                </div>
              </div>
              <figcaption>Partido de ejemplo</figcaption>
            </figure>
          </li>
          <li>
            <div>
              <h3>Paga.</h3>
              <p>Paga tu cupo en la app, con tarjeta o con tu saldo. Ves el precio antes de reservar.</p>
            </div>
            <figure>
              <div class="card pay">
                <CupoLibre class="seat" />
                <dl>
                  <div><dt>Cantidad a pagar</dt><dd class="title">$2.50</dd></div>
                  <div><dt>Tu saldo</dt><dd class="title">$7.00</dd></div>
                </dl>
              </div>
              <figcaption>Precio y saldo de ejemplo</figcaption>
            </figure>
          </li>
          <li>
            <div>
              <h3>Juega.</h3>
              <p>Llega, conoce al resto y juega. Puedes ir por tu cuenta o con amigos.</p>
            </div>
            <figure class="team" aria-hidden="true">
              <Cromo name="Dani" photo="dani" :tilt="-6" />
              <Cromo :name="name || 'Tú'" mine :tilt="2" />
              <Cromo name="Andrés" photo="andres" :tilt="6" />
            </figure>
          </li>
        </ol>
      </section>

      <Organiza id="organiza" :name="name" />

      <section class="rules">
        <div class="wrap">
          <h2>La letra chica, en grande.</h2>
          <dl>
            <div v-for="rule in rules" :key="rule.big">
              <dt class="title">{{ rule.big }}</dt>
              <dd>{{ rule.text }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="wrap sports">
        <h2>No solo fútbol.</h2>
        <Deportes />
      </section>

      <section class="wrap end">
        <div>
          <h2>Empezamos en {{ site.city }}.</h2>
          <Tiendas />
          <a v-if="!name" class="button" href="#nombre" @click.prevent="change">Pegar mi cromo</a>
        </div>
        <div class="last" aria-hidden="true">
          <Cromo v-if="name" :name="name" :tilt="5" />
          <CupoLibre v-else />
        </div>
      </section>
    </main>
    <Pie />
  </div>
</template>

<style scoped>
.top { display: flex; align-items: center; justify-content: space-between; padding-block: 16px; }
.logo { width: 104px; }
nav { display: flex; gap: 32px; }

/* Portada */
.hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; overflow-x: clip; padding: 0 var(--edge) var(--section); }
h1 { font-size: clamp(52px, 15.5vw, 190px); line-height: 0.92; letter-spacing: -0.035em; }
h1.pasted { font-size: clamp(38px, 12.6vw, 190px); }
.lead { max-width: 34em; font-size: clamp(18px, 1.6vw, 22px); line-height: 1.4; }
.album {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  gap: 14px 10px;
  width: 116vw;
  margin-left: calc(50% - 58vw);
  padding-block: 14px;
}
.p5 { display: none; }
.mine { position: relative; order: 1; }
.p3 { order: 0; }
.p4 { order: 2; }
.slot { cursor: pointer; }
.landed { position: absolute; inset: 0; animation: land 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.1) both; }
@keyframes land {
  from { opacity: 0; transform: translateY(-70px) scale(1.5) rotate(14deg); }
}
.action { display: grid; gap: 14px; }
label { display: block; margin-bottom: 6px; font-weight: 700; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
input {
  flex: 1 1 200px;
  min-width: 0;
  height: 58px;
  padding: 0 16px;
  border: 2px solid var(--tinta);
  border-radius: 4px;
  background: var(--papel);
  color: var(--tinta);
  font: 400 19px var(--body);
}
form .button { flex: 1 0 auto; }
.note { margin-top: 8px; font-size: 15px; }
.note.error { padding: 8px 12px; border-radius: 4px; background: var(--papel); color: var(--tomate); font-weight: 700; }
.done { display: grid; gap: 14px; outline: none; }

/* Pasos */
.steps { padding-bottom: var(--section); scroll-margin-top: 24px; }
h2 { font-size: clamp(34px, 6vw, 84px); }
.steps h2 { font-size: clamp(22px, 2.2vw, 30px); letter-spacing: -0.01em; }
.steps li {
  display: grid;
  align-items: center;
  gap: 28px;
  padding-block: clamp(36px, 5vw, 64px);
}
.steps li + li { border-top: 2px solid var(--espacio-foto); }
h3 { font-size: clamp(60px, 13.5vw, 190px); line-height: 0.95; letter-spacing: -0.035em; }
.steps li p { max-width: 27em; }
.steps h3 + p { margin-top: 14px; font-size: clamp(18px, 1.5vw, 21px); }
figure { width: 100%; max-width: 420px; }
figcaption { margin-top: 10px; font-size: 15px; }
.card { display: grid; gap: 14px; padding: 14px; border-radius: 6px; background: var(--papel); font-size: 16px; line-height: 1.35; }
.where { display: grid; grid-template-columns: 92px 1fr; gap: 14px; }
.court { height: 96px; border-radius: 3px; background: var(--espacio-foto); }
.court svg { width: 100%; height: 100%; fill: none; stroke: var(--papel); stroke-width: 2.5; }
.place { font-size: 18px; margin-bottom: 4px; }
.open { margin-top: 6px; font-size: 19px; color: var(--tomate); }
.minis { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; }
.mini {
  display: grid;
  place-items: center;
  aspect-ratio: 3 / 4;
  border: 2px solid var(--papel);
  border-radius: 2px;
  background: var(--tinta);
  box-shadow: 0 1.5px 4px rgb(13 44 59 / 0.3);
  color: #fff;
  font-size: 14px;
}
.mini:nth-child(odd) { rotate: -2deg; }
.mini:nth-child(even) { rotate: 1.5deg; }
.mini.empty { border: 1.5px dashed var(--tomate); background: none; box-shadow: none; rotate: none; }
.mini svg { width: 62%; }
.pay { grid-template-columns: 84px 1fr; align-items: center; gap: 14px; }
.pay dl > div { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 12px; padding-block: 12px; }
.pay dl > div + div { border-top: 2px solid var(--espacio-foto); }
.pay dd { font-size: 21px; }
.team { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }

/* Reglas */
.rules { padding-block: var(--section); background: var(--papel); }
.rules h2 { max-width: 12em; }
.rules dl { margin-top: clamp(36px, 5vw, 72px); }
.rules dl > div { display: grid; gap: 8px 48px; padding-block: 26px; border-top: 2px solid var(--espacio-foto); }
.rules dt { font-size: clamp(25px, 3.4vw, 48px); }
.rules dd { max-width: 34em; }

/* Deportes y cierre */
.sports { padding-block: var(--section); }
.end { display: grid; align-items: center; gap: 36px; padding-bottom: var(--section); }
.end > div:first-child { display: grid; justify-items: start; gap: 20px; }
.last { width: min(52vw, 230px); }
.end :deep(.soon) { font-size: clamp(18px, 1.6vw, 22px); }

@media (max-width: 480px) {
  .how { display: none; }
}
@media (min-width: 640px) {
  .album { grid-template-columns: repeat(7, 1fr); width: min(112vw, 1900px); margin-left: calc(50% - min(56vw, 950px)); }
  .p5 { display: block; order: 0; }
  .p0 { order: 1; }
  .p1 { order: 2; }
  .mine { order: 3; scale: 1.12; z-index: 1; margin-inline: 6%; }
  .p2 { order: 4; }
  .p3 { order: 5; }
  .p4 { order: 6; }
}
@media (min-width: 860px) {
  .hero { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 20px 0; }
  h1, h1.pasted { grid-column: 1 / -1; font-size: clamp(90px, 13.2vw, 190px); }
  h1.pasted { font-size: clamp(90px, 12vw, 176px); }
  .album { grid-column: 1 / -1; grid-row: 2; padding-block: 26px; }
  .lead, .action { grid-row: 3; }
  .lead { margin-right: 48px; }
  .steps li { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 48px; }
  h3 { font-size: clamp(90px, 11.5vw, 170px); }
  .end { grid-template-columns: 1fr auto; }
  figure { justify-self: end; }
  .rules dl > div { grid-template-columns: 1.15fr 1fr; align-items: baseline; padding-block: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .landed { animation: none; }
}
</style>
