// Todo lo que cambia con el nombre, las tiendas o los textos legales vive aquí.
export const site = {
  name: 'Yaf', // Si cambia, cambia también public/marca/ y public/compartir.jpg
  url: 'https://yaf.com.ec',
  city: 'Quito',

  // Vacío = "muy pronto". Pega aquí el enlace público de cada tienda y los
  // botones aparecen solos en el inicio y en los enlaces compartidos.
  stores: {
    ios: '',
    android: '',
  },

  // Invitaciones para probar la app. Solo se ven en los partidos compartidos,
  // para quien no la tiene, y dejan de usarse cuando hay enlace de tienda.
  // Cualquiera que abra un partido compartido podrá verlas.
  testing: {
    ios: 'https://testflight.apple.com/join/Mm1PxA52',
    android: 'https://play.google.com/apps/internaltest/4700523881807875323',
  },

  // Salen al pie de todas las páginas.
  contact: [
    { label: 'Ayuda:', email: 'ayuda@yaf.com.ec' },
    { label: '¿Tienes una cancha?', email: 'canchas@yaf.com.ec' },
    { label: 'Contacto:', email: 'info@yaf.com.ec' },
  ],

  // Para quien quiere organizar partidos. Sin `email` no hay botón.
  organizers: {
    email: 'organizadores@yaf.com.ec',
    pay: '', // lo que se paga por partido, por ejemplo '$5'
  },

  // El esquema que abren las versiones ya instaladas. No lo cambies.
  matchLink: 'golfinder.deep.com://details/',
};
