# AgroForm México

Sitio de presentación y captación de clientes de AgroForm, construido con Astro y publicado en Cloudflare Workers. Las páginas de contenido se prerenderizan y Keystatic Cloud usa las rutas de servidor del Worker.

## Desarrollo

Requiere Node.js 22.23.4 o posterior.

```sh
npm install
npm run dev
```

## Keystatic Cloud

El panel editorial está disponible en `/keystatic` y se conecta al proyecto
`agroform/agroform`. Inicia sesión con una cuenta autorizada para editar las
páginas y publica los cambios desde Keystatic Cloud. El esquema editorial está
definido en `keystatic.config.ts`; las páginas públicas actuales todavía
mantienen su contenido en los archivos Astro.

La integración añade rutas dinámicas de administración y API, servidas por el
adaptador de Astro para Cloudflare Workers.

## Validación y publicación

```sh
npm run check
npm run build
cf build
cf dev
```

Para publicar, configura el Worker en Cloudflare y ejecuta `cf deploy`. `npm run deploy` ejecuta el mismo comando.

## Antes de publicar

- Confirmar la razón social, RFC, teléfono, municipio y estado de domicilio, y el estado de registro de marca. Los avisos legales señalan los campos pendientes.
- Revisar legalmente el Aviso de Privacidad y los Términos y Condiciones.
- Confirmar las cifras comerciales y alcances vigentes de las pólizas.
- Las fotografías de paisajes se sirven desde Unsplash. Los enlaces de agenda abren Google Calendar.

El formulario de contacto prepara un correo en la aplicación de email del visitante y no envía ni almacena información en un servidor.
