import { createReader } from '@keystatic/core/reader';
import config from '../../keystatic.config';

const reader = createReader(process.cwd(), config);

export type PageSlug = keyof typeof reader.singletons;
export type PageContent = Awaited<ReturnType<typeof reader.singletons.inicio.readOrThrow>>;

export function readPage(slug: PageSlug): Promise<PageContent> {
  return reader.singletons[slug].readOrThrow();
}
