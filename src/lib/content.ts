import { load } from 'js-yaml';

export interface ContentCard {
  eyebrow?: string;
  title?: string;
  body?: string;
  price?: string;
  features?: readonly string[];
  linkLabel?: string;
  linkHref?: string;
}

export interface ContentSection {
  layout: 'split' | 'cards' | 'pricing' | 'timeline' | 'stats' | 'comparison' | 'list' | 'manifesto' | 'cta' | 'contact';
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  paragraphs?: readonly string[];
  imageAlt?: string;
  cards?: readonly ContentCard[];
  points?: readonly string[];
  stats?: readonly { value: string; label: string }[];
  rows?: readonly { feature: string; basic: string; standard: string; premium: string }[];
  tableHeaders?: readonly string[];
  quote?: string;
  cite?: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface PageContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    imageAlt: string;
    index: string;
    galleryCount: string;
    buttonLabel: string;
    scrollLabel: string;
  };
  sections: readonly ContentSection[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  emailLabel: string;
  calendarLabel: string;
  addressLabel: string;
  departmentsLabel: string;
  email: string;
  calendarUrl: string;
  address: string;
  city: string;
  departments: readonly { label: string; email: string }[];
  form: {
    nameLabel: string;
    emailLabel: string;
    serviceLabel: string;
    messageLabel: string;
    consentLabel: string;
    privacyLabel: string;
    formNotice: string;
    submitLabel: string;
    services: readonly string[];
  };
}

export interface SiteContent {
  header: {
    brandName: string;
    logoAlt: string;
    homeLabel: string;
    skipLabel: string;
    navAriaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    contactLabel: string;
    navLinks: readonly { label: string; href: string }[];
  };
  footer: {
    brandName: string;
    homeLabel: string;
    tagline: string;
    exploreLabel: string;
    contactLabel: string;
    visitLabel: string;
    address: string;
    email: string;
    calendarLabel: string;
    calendarUrl: string;
    socials: readonly { label: string; url: string }[];
    exploreLinks: readonly { label: string; href: string }[];
    legalLinks: readonly { label: string; href: string }[];
    copyright: string;
  };
  cookies: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    policyLabel: string;
    rejectLabel: string;
    customizeLabel: string;
    acceptLabel: string;
    saveLabel: string;
    necessaryLabel: string;
    analyticsLabel: string;
    advertisingLabel: string;
  };
  contact: ContactContent;
}

const contentFiles = import.meta.glob<string>('../content/keystatic/*.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export function getContent<T>(name: string): T {
  const path = `../content/keystatic/${name}.yaml`;
  const source = contentFiles[path];
  if (typeof source !== 'string') {
    throw new Error(`Keystatic content file "${path}" is missing.`);
  }

  const content = load(source);
  if (!content || typeof content !== 'object') {
    throw new Error(`Keystatic content file "${path}" must contain a YAML object.`);
  }

  return content as T;
}

export function getPageContent(name: string): PageContent {
  const content = getContent<PageContent>(name);
  if (!content.metaTitle || !content.metaDescription || !content.hero || !Array.isArray(content.sections)) {
    throw new Error(`Keystatic page content "${name}" is missing required fields.`);
  }
  return content;
}

export function getSiteContent(): SiteContent {
  const content = getContent<SiteContent>('site');
  if (!content.header || !content.footer || !content.cookies || !content.contact) {
    throw new Error('Keystatic site content is missing required sections.');
  }
  return content;
}
