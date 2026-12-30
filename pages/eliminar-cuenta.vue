<script setup lang="ts">
import { legal as d } from '~/legal.config';
import { site } from '~/site.config';

useHead({ title: `Eliminar tu cuenta de ${site.name}` });
</script>

<template>
  <Legal>
    <h1>Eliminar tu cuenta de {{ site.name }}</h1>

    <h2>Desde la app</h2>
    <ol>
      <li>Abre {{ site.name }} y toca el ícono de ajustes.</li>
      <li>Toca «Eliminar cuenta» y confirma.</li>
    </ol>
    <p>Si tienes partidos próximos, primero sal de ellos.</p>

    <h2>Sin la app</h2>
    <p>Escribe a <a :href="`mailto:${d.email}`">{{ d.email }}</a> desde el correo de tu cuenta, con el asunto «Eliminar mi cuenta». La eliminaremos en un máximo de {{ d.deletionDays }} días. Si eres organizador, pídelo también por correo.</p>

    <h2>Qué se elimina</h2>
    <ul>
      <li>Tu ingreso a la app.</li>
      <li>Tu nombre, correo, teléfono, Instagram y fecha de nacimiento de nuestra base de datos.</li>
      <li>Tus avisos y el código de tu teléfono para recibirlos.</li>
    </ul>

    <h2>Qué se conserva</h2>
    <ul>
      <li>Los registros de tus reservas, pagos y saldo, sin tu nombre ni tu correo, hasta por {{ d.recordsKept }}, por motivos contables.</li>
      <li>Stripe conserva los datos de tus pagos, con tu nombre y correo, según sus propias obligaciones legales.</li>
    </ul>
    <p><strong>Si tienes saldo en la app, lo pierdes al eliminar la cuenta.</strong> No se puede deshacer.</p>
    <p><a href="/privacidad">Política de privacidad</a></p>
  </Legal>
</template>
