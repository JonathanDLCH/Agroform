import { config, fields, singleton } from '@keystatic/core';

const text = (label: string, multiline = false) => fields.text({ label, multiline });

const textList = (label: string) =>
  fields.array(fields.text({ label: 'Texto', multiline: true }), { label });

const cardList = fields.array(
  fields.object({
    eyebrow: text('Etiqueta'),
    title: text('Título'),
    body: text('Descripción', true),
    price: text('Precio (opcional)'),
    features: textList('Características'),
    linkLabel: text('Texto del enlace'),
    linkHref: text('Destino del enlace'),
  }),
  { label: 'Tarjetas' },
);

const sectionList = fields.array(
  fields.object({
    layout: fields.select({
      label: 'Diseño de sección',
      options: [
        { label: 'Dos columnas', value: 'split' },
        { label: 'Tarjetas', value: 'cards' },
        { label: 'Planes y precios', value: 'pricing' },
        { label: 'Línea de tiempo', value: 'timeline' },
        { label: 'Indicadores', value: 'stats' },
        { label: 'Tabla comparativa', value: 'comparison' },
        { label: 'Lista', value: 'list' },
        { label: 'Cita destacada', value: 'manifesto' },
        { label: 'Llamado a la acción', value: 'cta' },
        { label: 'Contacto', value: 'contact' },
      ],
      defaultValue: 'cards',
    }),
    id: text('Ancla de sección'),
    eyebrow: text('Antetítulo'),
    title: text('Título'),
    intro: text('Introducción', true),
    imageAlt: text('Descripción de la fotografía'),
    paragraphs: textList('Párrafos'),
    tableHeaders: textList('Encabezados de tabla'),
    cards: cardList,
    points: textList('Puntos'),
    stats: fields.array(
      fields.object({ value: text('Cifra'), label: text('Descripción') }),
      { label: 'Indicadores' },
    ),
    rows: fields.array(
      fields.object({
        feature: text('Servicio o característica'),
        basic: text('Básica'),
        standard: text('Estándar'),
        premium: text('Premium'),
      }),
      { label: 'Filas comparativas' },
    ),
    quote: text('Cita'),
    cite: text('Atribución'),
    linkLabel: text('Texto del botón'),
    linkHref: text('Destino del botón'),
  }),
  { label: 'Secciones de la página' },
);

const pageSchema = {
  metaTitle: text('Título SEO'),
  metaDescription: text('Descripción SEO', true),
  hero: fields.object({
    eyebrow: text('Antetítulo'),
    title: text('Título principal'),
    description: text('Descripción', true),
    imageAlt: text('Descripción de la fotografía'),
    index: text('Número de galería'),
    galleryCount: text('Total de páginas de galería'),
    buttonLabel: text('Texto del botón'),
    scrollLabel: text('Texto para indicar desplazamiento'),
  }),
  sections: sectionList,
};

const page = (label: string, path: string) =>
  singleton({ label, path, format: 'yaml', schema: pageSchema });

export default config({
  storage: { kind: 'cloud' },
  cloud: { project: 'agroform/agroform' },
  ui: {
    brand: { name: 'AgroForm México' },
    navigation: {
      'Contenido global': ['site'],
      Páginas: ['home', 'nosotros', 'soluciones', 'beneficios', 'infraestructura', 'contacto'],
      Legales: ['privacidad', 'terminos', 'legales'],
    },
  },
  singletons: {
    site: singleton({
      label: 'Contenido global',
      path: 'src/content/keystatic/site',
      format: 'yaml',
      schema: {
        header: fields.object({
          brandName: text('Nombre de marca'),
          logoAlt: text('Descripción del logotipo'),
          homeLabel: text('Etiqueta de inicio'),
          skipLabel: text('Enlace para saltar al contenido'),
          navAriaLabel: text('Descripción accesible de la navegación'),
          menuOpenLabel: text('Etiqueta para abrir menú'),
          menuCloseLabel: text('Etiqueta para cerrar menú'),
          contactLabel: text('Texto del botón de contacto'),
          navLinks: fields.array(
            fields.object({ label: text('Etiqueta'), href: text('Destino') }),
            { label: 'Navegación principal' },
          ),
        }),
        footer: fields.object({
          brandName: text('Nombre de marca'),
          homeLabel: text('Descripción accesible del enlace de inicio'),
          tagline: text('Frase de marca'),
          exploreLabel: text('Título de navegación'),
          contactLabel: text('Título de contacto'),
          visitLabel: text('Título de dirección'),
          address: text('Dirección', true),
          email: text('Correo de ventas'),
          calendarLabel: text('Texto de agenda'),
          calendarUrl: text('Enlace de agenda'),
          socials: fields.array(
            fields.object({ label: text('Red social'), url: text('Enlace') }),
            { label: 'Redes sociales' },
          ),
          exploreLinks: fields.array(
            fields.object({ label: text('Etiqueta'), href: text('Destino') }),
            { label: 'Enlaces de navegación' },
          ),
          legalLinks: fields.array(
            fields.object({ label: text('Etiqueta'), href: text('Destino') }),
            { label: 'Enlaces legales' },
          ),
          copyright: text('Texto de derechos reservados'),
        }),
        cookies: fields.object({
          ariaLabel: text('Descripción accesible'),
          eyebrow: text('Antetítulo'),
          title: text('Título'),
          description: text('Descripción', true),
          policyLabel: text('Enlace al aviso'),
          rejectLabel: text('Botón rechazar'),
          customizeLabel: text('Botón personalizar'),
          acceptLabel: text('Botón aceptar'),
          saveLabel: text('Botón guardar'),
          necessaryLabel: text('Cookies necesarias'),
          analyticsLabel: text('Cookies analíticas'),
          advertisingLabel: text('Cookies publicitarias'),
        }),
        contact: fields.object({
          eyebrow: text('Antetítulo'),
          title: text('Título de contacto'),
          description: text('Descripción', true),
          emailLabel: text('Etiqueta del correo'),
          calendarLabel: text('Etiqueta de agenda'),
          addressLabel: text('Etiqueta de dirección'),
          departmentsLabel: text('Etiqueta de otras áreas'),
          email: text('Correo de atención'),
          calendarUrl: text('Enlace para agendar'),
          address: text('Dirección', true),
          city: text('Ciudad y estado'),
          departments: fields.array(
            fields.object({ label: text('Área'), email: text('Correo') }),
            { label: 'Correos por área' },
          ),
          form: fields.object({
            nameLabel: text('Campo nombre'),
            emailLabel: text('Campo correo'),
            serviceLabel: text('Campo servicio'),
            messageLabel: text('Campo mensaje'),
            consentLabel: text('Consentimiento de privacidad', true),
            privacyLabel: text('Enlace al aviso de privacidad'),
            formNotice: text('Nota sobre el formulario', true),
            submitLabel: text('Botón de envío'),
            services: textList('Opciones de servicio'),
          }),
        }),
      },
    }),
    home: page('Inicio', 'src/content/keystatic/home'),
    nosotros: page('Nosotros', 'src/content/keystatic/nosotros'),
    soluciones: page('Soluciones', 'src/content/keystatic/soluciones'),
    beneficios: page('Beneficios', 'src/content/keystatic/beneficios'),
    infraestructura: page('Infraestructura', 'src/content/keystatic/infraestructura'),
    contacto: page('Contacto', 'src/content/keystatic/contacto'),
    privacidad: page('Aviso de privacidad', 'src/content/keystatic/privacidad'),
    terminos: page('Términos y condiciones', 'src/content/keystatic/terminos'),
    legales: page('Aviso legal', 'src/content/keystatic/legales'),
  },
});
