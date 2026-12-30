<script setup lang="ts">
import { legal as d } from '~/legal.config';
import { site } from '~/site.config';

useHead({ title: `Política de privacidad de ${site.name}` });
</script>

<template>
  <Legal>
    <h1>Política de privacidad de {{ site.name }}</h1>
    <p>Última actualización: {{ d.updated }}</p>
    <p>{{ site.name }} es una app para encontrar partidos, reservar un cupo y jugar. El responsable de tus datos es {{ d.owner }}, en {{ d.city }}, Ecuador. Escríbenos a <a :href="`mailto:${d.email}`">{{ d.email }}</a>.</p>

    <h2>Qué datos guardamos</h2>
    <ul>
      <li><strong>Tu cuenta:</strong> nombre, correo e identificador de usuario, que recibimos cuando ingresas con Google o Apple.</li>
      <li><strong>Tu perfil:</strong> número de WhatsApp, fecha de nacimiento y, si quieres, tu Instagram.</li>
      <li><strong>Tus reservas:</strong> partidos, pagos, cancelaciones y saldo en la app.</li>
      <li><strong>Si activas los avisos:</strong> tu ciudad, tu deporte, qué avisos quieres y un código de tu teléfono para enviártelos. Solo tú puedes verlos en la app.</li>
      <li><strong>Si eres organizador:</strong> tu teléfono, los partidos que creas y las fotos que subes.</li>
    </ul>
    <p>No guardamos los datos de tu tarjeta: los recibe y procesa Stripe.</p>
    <p>Si tocas «Cerca de ti», usamos tu ubicación en tu teléfono para ordenar los partidos. No la guardamos en nuestra base de datos. Los mapas de la app son de Google o Apple, según tu teléfono.</p>

    <h2>Para qué los usamos</h2>
    <ul>
      <li>Crear tu cuenta y comprobar que eres mayor de 18 años.</li>
      <li>Reservar tu cupo, cobrar y darte saldo si corresponde.</li>
      <li>Enviarte correos sobre tus reservas.</li>
      <li>Si los activas, enviarte avisos de partidos en tu ciudad y de cambios en los tuyos. Puedes apagarlos en Ajustes.</li>
      <li>Ayudarte cuando nos escribes.</li>
    </ul>
    <p>No vendemos tus datos ni los usamos para mostrarte publicidad.</p>

    <h2>Qué ven otras personas</h2>
    <ul>
      <li>Los demás jugadores ven tu nombre y los partidos en los que juegas. No ven tu correo, tu teléfono ni tu fecha de nacimiento.</li>
      <li>Si eres organizador, los jugadores ven tu correo y tu teléfono para poder contactarte.</li>
    </ul>

    <h2>Con quién los compartimos</h2>
    <p>Solo con los servicios que hacen funcionar la app:</p>
    <ul>
      <li><strong>Google (Firebase, Google Cloud y Google Maps):</strong> ingreso, base de datos, servidores, avisos y mapas.</li>
      <li><strong>Apple:</strong> ingreso con Apple, avisos y mapas en iPhone.</li>
      <li><strong>Stripe:</strong> pagos. Recibe tu nombre y correo.</li>
      <li><strong>Resend:</strong> envío de correos.</li>
    </ul>
    <p>Estos servicios pueden guardar datos fuera de Ecuador, por ejemplo en Estados Unidos. También podemos entregar datos si la ley nos obliga.</p>

    <h2>Cuánto tiempo los guardamos</h2>
    <p>Mientras tengas tu cuenta. Al eliminarla borramos tu perfil, y conservamos los registros de pago sin tu nombre ni tu correo. Mira los detalles en <a href="/eliminar-cuenta">Eliminar tu cuenta</a>.</p>

    <h2>Tus derechos</h2>
    <p>Puedes pedir ver, corregir, actualizar, eliminar o recibir una copia de tus datos, u oponerte a su uso, como lo establece la Ley Orgánica de Protección de Datos Personales del Ecuador. Escríbenos a <a :href="`mailto:${d.email}`">{{ d.email }}</a>. Si no estás conforme con la respuesta, puedes acudir a la Superintendencia de Protección de Datos Personales.</p>

    <h2>Menores de edad</h2>
    <p>{{ site.name }} es solo para mayores de 18 años. Si crees que un menor tiene una cuenta, escríbenos y la eliminaremos.</p>

    <h2>Cambios</h2>
    <p>Si cambiamos algo importante, lo avisaremos en la app o por correo.</p>
  </Legal>
</template>
