import { EN_COPY } from './locales/en';
import { ES_COPY } from './locales/es';
import { FR_COPY } from './locales/fr';
import { HA_COPY } from './locales/ha';
import { IG_COPY } from './locales/ig';
import { YO_COPY } from './locales/yo';
import { Language, LANGUAGES, LanguageOption, SiteCopy } from './types';

export type { Language, LanguageOption, SiteCopy };
export { LANGUAGES };

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'ha', 'yo', 'ig', 'fr', 'es'];

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: EN_COPY,
  ha: HA_COPY,
  yo: YO_COPY,
  ig: IG_COPY,
  fr: FR_COPY,
  es: ES_COPY,
};
