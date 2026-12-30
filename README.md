# Página de Yaf

Sitio estático en Nuxt, alojado en Netlify. Solo en español, con el estilo "Cromos" de la app.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run generate   # deja el sitio en dist/
```

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Nombre, ciudad, enlaces de prueba y de las tiendas, correos de contacto, correo y pago de organizadores | `site.config.ts` |
| Datos de las páginas legales | `legal.config.ts` |
| Portada | `pages/index.vue` |
| Sección para organizadores, y su página `/organiza` para enviarla | `components/Organiza.vue` |
| Enlaces de partidos compartidos | `pages/redirection.vue` |
| Logo e íconos (copiados de la app) | `public/marca/`, `public/favicon.ico` |
| Imagen que se ve al compartir en WhatsApp | `public/compartir.jpg` |

- **No cambies** `/redirection?id=` ni `golfinder.deep.com://`: los usan las versiones ya instaladas.
- `/privacidad` y `/eliminar-cuenta` salen de `legal.config.ts`. Si cambias el texto, cambia también la fecha. Falta la revisión de un abogado antes del lanzamiento público.
- Las personas de las fotos son inventadas, hechas con IA. No las uses como testimonios.
- Fuentes Archivo y Figtree: Open Font License, textos en `public/fonts/`. Íconos: Material Design Icons, Apache 2.0.
