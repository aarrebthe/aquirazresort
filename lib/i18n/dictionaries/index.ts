import { pt } from './pt';
import { en } from './en';
import { es } from './es';

export type { Dictionary } from './pt';

export const LANGS = ['pt', 'en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const CONTENT: Record<Lang, typeof pt> = { pt, en, es };

export const LANG_LABELS: Record<Lang, string> = { pt: 'PT', en: 'EN', es: 'ES' };
export const LANG_NAMES: Record<Lang, string> = { pt: 'Português', en: 'English', es: 'Español' };
