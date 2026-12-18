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
definido en `keystatic.config.ts`; el contenido de cada página se guarda en
`src/content/keystatic/*.yaml` y las rutas Astro lo leen durante la generación
del sitio.

La integración añade rutas dinámicas de administración y API, servidas por el
adaptador de Astro para Cloudflare Workers.

### Publicación automática

Keystatic Cloud guarda las ediciones en el repositorio de GitHub. Para que
también se publiquen en el sitio, **Workers Builds** debe observar la misma
rama que recibe los cambios de Keystatic. La configuración actual del Worker
`agroform-landing` ya está conectada a este repositorio, observa `master` y
ejecuta `npx cf build` seguido de `npx cf deploy --prebuilt`; los commits a esa
rama disparan el build y despliegue en Cloudflare. Si Keystatic Cloud está
configurado para guardar cambios en otra rama, actualiza la rama de producción
en Workers & Pages → el Worker → Settings → Builds.

Si Workers Builds se deshabilita, los cambios quedan guardados en GitHub pero
requieren una publicación manual:

```sh
npm run build
npm run deploy
```

## Validación y publicación

```sh
npm run check
npm run build
cf build
cf dev
```

`npm run deploy` ejecuta `cf deploy` para publicar manualmente.

## Antes de publicar

- Confirmar la razón social, RFC, teléfono, municipio y estado de domicilio, y el estado de registro de marca. Los avisos legales señalan los campos pendientes.
- Revisar legalmente el Aviso de Privacidad y los Términos y Condiciones.
- Confirmar las cifras comerciales y alcances vigentes de las pólizas.
- Las fotografías de paisajes se sirven desde Unsplash. Los enlaces de agenda abren Google Calendar.

El formulario de contacto prepara un correo en la aplicación de email del visitante y no envía ni almacena información en un servidor.
