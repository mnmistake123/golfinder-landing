<script setup lang="ts">
// Para conseguir organizadores. Sale en el inicio y, sola, en /organiza.
import { site } from '~/site.config';

defineProps<{ name?: string; page?: boolean }>();
const { email, pay } = site.organizers;
const subject = `Quiero organizar partidos en ${site.name}`;
const body = 'Hola, quiero organizar partidos.\n\nMi nombre:\nMi sector en la ciudad:\nDeportes que organizaría:\nMi WhatsApp:\n';
const link = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const jobs = [
  { big: 'Arma', text: 'Elige la cancha, el deporte, el día y la hora. Publica el partido en la app.' },
  { big: 'Invita', text: 'Envía el enlace a tus amigos. ¿Faltan jugadores? Otros pueden sumarse desde la app.' },
  { big: 'Recibe', text: 'Cada jugador paga su cupo en la app. No tienes que cobrarle a nadie.' },
];
</script>

<template>
  <section class="organize">
    <div class="wrap">
      <div class="pitch">
        <component :is="page ? 'h1' : 'h2'">Arma el partido. <span>Te pagamos.</span></component>
        <p class="lead">
          Buscamos organizadores en {{ site.city }}. Arma un partido, invita a tus amigos y {{ site.name }} te paga por cada partido que organices.
        </p>
        <p v-if="pay" class="title pay">{{ pay }} <span>por partido</span></p>
        <div v-if="email">
          <a class="button" :href="link">Quiero organizar</a>
          <p class="write">O escríbenos a <strong>{{ email }}</strong></p>
        </div>
      </div>

      <div class="rare" aria-hidden="true">
        <Cromo name="Lu" photo="lu" :tilt="-11" />
        <Cromo name="Mateo" photo="mateo" :tilt="10" />
        <div class="star">
          <div class="sheet">
            <div class="picture"><Chaleco label="$" /></div>
            <p class="title">{{ name || 'Tú' }}</p>
            <p class="role">Organiza</p>
          </div>
        </div>
      </div>

      <ol>
        <li v-for="job in jobs" :key="job.big">
          <h3>{{ job.big }}</h3>
          <p>{{ job.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.organize { padding-block: var(--section); background: var(--espacio-foto); }
.wrap { display: grid; gap: 48px; }
.pitch { display: grid; justify-items: start; gap: 22px; }
h1, h2 { font-size: clamp(34px, 11.4vw, 96px); line-height: 0.95; letter-spacing: -0.035em; }
:is(h1, h2) span { display: block; white-space: nowrap; }
.lead { max-width: 28em; font-size: clamp(19px, 1.8vw, 24px); line-height: 1.4; }
.write { margin-top: 12px; font-size: 16px; overflow-wrap: anywhere; }
.pay { font-size: clamp(40px, 6vw, 72px); }
.pay span { font-size: 0.45em; }

.rare { position: relative; width: min(100%, 420px); aspect-ratio: 420 / 330; margin-inline: auto; }
.rare > * { position: absolute; }
.rare > .cromo { width: 40%; top: 14%; }
.rare > .cromo:nth-child(1) { left: 0; }
.rare > .cromo:nth-child(2) { right: 0; }
.rare > .cromo:nth-child(2) :deep(.name) { text-align: right; }
.star { left: 23%; top: 0; width: 54%; container-type: inline-size; rotate: -2deg; }
.sheet {
  padding: 5.5cqw 5.5cqw 4cqw;
  border-radius: 5px;
  background: var(--tinta);
  color: #fff;
  box-shadow: 0 8px 26px rgb(13 44 59 / 0.4);
}
.picture { display: grid; place-items: center; aspect-ratio: 480 / 500; background: var(--celeste); }
.picture svg { width: 66%; }
.sheet .title { overflow: hidden; margin-top: 5cqw; font-size: 13cqw; line-height: 1.15; white-space: nowrap; text-overflow: ellipsis; }
.role { font-size: max(13px, 7cqw); font-weight: 700; line-height: 1.3; }

ol { display: grid; gap: 28px; }
li { padding-top: 18px; border-top: 2px solid var(--tinta); }
h3 { font-size: clamp(26px, 3vw, 42px); }
li p { max-width: 26em; margin-top: 10px; }

@media (min-width: 860px) {
  .wrap { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); align-items: center; gap: 72px 48px; }
  h1, h2 { font-size: clamp(56px, 6.7vw, 106px); }
  ol { grid-column: 1 / -1; grid-template-columns: repeat(3, 1fr); gap: 32px; }
}
</style>
