import { config, fields, singleton } from '@keystatic/core';

const pageSchema = {
  metaTitle: fields.text({ label: 'Título SEO' }),
  metaDescription: fields.text({ label: 'Descripción SEO', multiline: true }),
  eyebrow: fields.text({ label: 'Antetítulo' }),
  title: fields.text({ label: 'Título principal' }),
  description: fields.text({ label: 'Descripción', multiline: true }),
  content: fields.markdoc({
    label: 'Contenido',
  }),
};

const page = (label: string, path: string) =>
  singleton({
    label,
    path: `src/content/keystatic/${path}`,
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
    brand: {
      name: 'AgroForm México',
    },
    navigation: {
      'Páginas del sitio': ['inicio', 'nosotros', 'soluciones', 'polizas', 'beneficios', 'infraestructura', 'contacto'],
    },
  },
  singletons: {
    inicio: page('Inicio', 'inicio'),
    nosotros: page('Nosotros', 'nosotros'),
    soluciones: page('Soluciones', 'soluciones'),
    polizas: page('Pólizas', 'polizas'),
    beneficios: page('Beneficios', 'beneficios'),
    infraestructura: page('Infraestructura', 'infraestructura'),
    contacto: page('Contacto', 'contacto'),
  },
});
