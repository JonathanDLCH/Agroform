# AgroForm México

Sitio de presentación y captación de clientes de AgroForm, construido con Astro y desplegado en Cloudflare Workers.

## Desarrollo

Requiere Node.js 22.23.4 o posterior.

```sh
npm install
npm run dev
```

## Validación y despliegue

```sh
npm run check
npm run build
npm run deploy
```

El proyecto usa el adaptador `@astrojs/cloudflare` y `cloudflare.config.ts`. `npm run deploy` ejecuta `cf deploy` y publica el Worker `agroform`. Para probarlo localmente, usa `cf dev`.

Si el repositorio está conectado con Workers Builds, configura el comando de build como `npm run build` y el comando de deploy como `npm run deploy`. No uses `npx wrangler deploy` sin añadir y mantener una configuración Wrangler; ese era el origen del error de despliegue.

## Keystatic Cloud

Keystatic Cloud está configurado para el proyecto `agroform/agroform`. El panel se sirve en `/keystatic`; ejecuta `npm run dev` y abre `http://localhost:4321/keystatic` para editar el contenido. El esquema de edición está en `keystatic.config.ts` y el contenido inicial vive en `src/content/keystatic/`.

El panel permite editar el contenido de todas las páginas, pólizas, tablas comparativas, avisos legales y elementos globales como navegación, pie de página, contacto y preferencias de cookies. Las páginas públicas se generan durante el build: después de publicar cambios en Keystatic, vuelve a ejecutar `npm run build` y `npm run deploy` para reflejarlos en el Worker.

Las páginas públicas se generan estáticamente. Los archivos YAML se importan durante el build (sin depender del sistema de archivos en tiempo de ejecución de Workers), por lo que un cambio guardado en Keystatic se publica al completar un nuevo build y despliegue. Mantén el proyecto Keystatic Cloud conectado al repositorio que contiene estos archivos para que las modificaciones queden guardadas junto con el código.

## Antes de publicar

- Confirmar la razón social, RFC, teléfono, municipio y estado de domicilio, y el estado de registro de marca. Los avisos legales señalan los campos pendientes.
- Revisar legalmente el Aviso de Privacidad y los Términos y Condiciones.
- Confirmar las cifras comerciales y alcances vigentes de las pólizas.
- Las fotografías de paisajes se sirven desde Unsplash. Los enlaces de agenda abren Google Calendar.

El formulario de contacto prepara un correo en la aplicación de email del visitante y no envía ni almacena información en un servidor.
