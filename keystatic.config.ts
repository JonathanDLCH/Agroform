import { config, fields, singleton } from '@keystatic/core';

const card = fields.object({
  eyebrow: fields.text({ label: 'Etiqueta' }),
  title: fields.text({ label: 'Título' }),
  body: fields.text({ label: 'Descripción', multiline: true }),
  price: fields.text({ label: 'Precio o nota', description: 'Opcional. Ejemplo: Desde $14,000 MXN / mes.' }),
  features: fields.array(fields.text({ label: 'Característica', multiline: true }), { label: 'Características' }),
  linkLabel: fields.text({ label: 'Texto del enlace' }),
  linkHref: fields.text({ label: 'Destino del enlace', description: 'Ruta interna como /contacto o URL completa.' }),
});

const section = fields.object({
  layout: fields.select({
    label: 'Diseño de sección',
    defaultValue: 'cards',
    options: [
      { label: 'Introducción con imagen', value: 'intro' },
      { label: 'Tarjetas', value: 'cards' },
      { label: 'Indicadores', value: 'stats' },
      { label: 'Línea de tiempo', value: 'timeline' },
      { label: 'Lista destacada', value: 'list' },
      { label: 'Tabla comparativa', value: 'comparison' },
      { label: 'Manifiesto / cita', value: 'manifesto' },
      { label: 'Llamado a la acción', value: 'feature' },
      { label: 'Contenido legal', value: 'legal' },
    ],
  }),
  eyebrow: fields.text({ label: 'Antetítulo' }),
  title: fields.text({ label: 'Título de sección' }),
  description: fields.text({ label: 'Descripción', multiline: true }),
  paragraphs: fields.array(fields.text({ label: 'Párrafo', multiline: true }), { label: 'Párrafos' }),
  image: fields.text({ label: 'URL de imagen', description: 'URL completa de una fotografía, si aplica.' }),
  imageAlt: fields.text({ label: 'Texto alternativo de imagen' }),
  cards: fields.array(card, { label: 'Tarjetas', itemLabel: (props) => props.fields.title.value || 'Tarjeta' }),
  stats: fields.array(fields.object({
    value: fields.text({ label: 'Cifra' }),
    label: fields.text({ label: 'Descripción' }),
  }), { label: 'Indicadores' }),
  items: fields.array(fields.object({
    title: fields.text({ label: 'Título' }),
    body: fields.text({ label: 'Descripción', multiline: true }),
  }), { label: 'Elementos de lista', itemLabel: (props) => props.fields.title.value || 'Elemento' }),
  points: fields.array(fields.text({ label: 'Punto', multiline: true }), { label: 'Lista de puntos' }),
  rows: fields.array(fields.object({
    feature: fields.text({ label: 'Servicio o característica' }),
    basic: fields.text({ label: 'Póliza Básica' }),
    standard: fields.text({ label: 'Póliza Estándar' }),
    premium: fields.text({ label: 'Póliza Premium' }),
  }), { label: 'Filas comparativas', itemLabel: (props) => props.fields.feature.value || 'Fila' }),
  quote: fields.text({ label: 'Cita' }),
  cite: fields.text({ label: 'Atribución' }),
  buttonLabel: fields.text({ label: 'Texto del botón' }),
  buttonHref: fields.text({ label: 'Destino del botón' }),
});

const pageSchema = {
  metaTitle: fields.text({ label: 'Título SEO' }),
  metaDescription: fields.text({ label: 'Descripción SEO', multiline: true }),
  heroEyebrow: fields.text({ label: 'Portada: antetítulo' }),
  heroTitle: fields.text({ label: 'Portada: título' }),
  heroEmphasis: fields.text({ label: 'Portada: frase destacada' }),
  heroDescription: fields.text({ label: 'Portada: descripción', multiline: true }),
  heroImage: fields.text({ label: 'Portada: URL de imagen' }),
  heroImageAlt: fields.text({ label: 'Portada: texto alternativo de imagen' }),
  heroIndex: fields.text({ label: 'Portada: número de galería' }),
  contactForm: fields.object({
    nameLabel: fields.text({ label: 'Formulario: campo de nombre' }),
    emailLabel: fields.text({ label: 'Formulario: campo de correo' }),
    serviceLabel: fields.text({ label: 'Formulario: campo de servicio' }),
    services: fields.array(fields.text({ label: 'Servicio' }), { label: 'Opciones de servicio' }),
    messageLabel: fields.text({ label: 'Formulario: campo de mensaje' }),
    consentText: fields.text({ label: 'Formulario: texto de consentimiento', multiline: true }),
    privacyLabel: fields.text({ label: 'Formulario: enlace de privacidad' }),
    notice: fields.text({ label: 'Formulario: nota', multiline: true }),
    submitLabel: fields.text({ label: 'Formulario: botón' }),
  }),
  contactDetails: fields.object({
    eyebrow: fields.text({ label: 'Contacto: antetítulo' }),
    title: fields.text({ label: 'Contacto: título' }),
    description: fields.text({ label: 'Contacto: descripción', multiline: true }),
    calendarUrl: fields.text({ label: 'Contacto: enlace de agenda' }),
    email: fields.text({ label: 'Contacto: correo de ventas' }),
    addressTitle: fields.text({ label: 'Contacto: localidad' }),
    address: fields.text({ label: 'Contacto: domicilio', multiline: true }),
    departments: fields.array(fields.object({
      label: fields.text({ label: 'Área' }),
      email: fields.text({ label: 'Correo' }),
    }), { label: 'Correos de otras áreas' }),
  }),
  sections: fields.array(section, {
    label: 'Secciones de la página',
    itemLabel: (props) => props.fields.title.value || 'Sección',
  }),
};

const page = (label: string, slug: string) =>
  singleton({
    label,
    path: `src/content/keystatic/${slug}`,
    format: 'yaml',
    schema: pageSchema,
  });

export default config({
  storage: {
    kind: 'cloud',
  },
  cloud: {
    project: 'agroform/agroform',
  },
  ui: {
    brand: { name: 'AgroForm México' },
    navigation: {
      Páginas: ['inicio', 'nosotros', 'soluciones', 'beneficios', 'infraestructura', 'contacto'],
      Legales: ['privacidad', 'terminos', 'legales'],
    },
  },
  singletons: {
    inicio: page('Inicio', 'inicio'),
    nosotros: page('Nosotros', 'nosotros'),
    soluciones: page('Soluciones', 'soluciones'),
    beneficios: page('Beneficios', 'beneficios'),
    infraestructura: page('Infraestructura', 'infraestructura'),
    contacto: page('Contacto', 'contacto'),
    privacidad: page('Aviso de privacidad', 'privacidad'),
    terminos: page('Términos y condiciones', 'terminos'),
    legales: page('Aviso legal', 'legales'),
  },
});
