import { languages, type Lang } from '../i18n/ui';

export type Alternates = Record<Lang, string>;

/** Construit les URL alternatives d'une page pour toutes les langues. */
export const alternatesFor = (url: (lang: Lang) => string): Alternates =>
  Object.fromEntries(languages.map((l) => [l, url(l)])) as Alternates;
