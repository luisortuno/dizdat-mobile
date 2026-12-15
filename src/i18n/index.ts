import { getLocales } from 'expo-localization';

import { en } from './en';
import { es, type Strings } from './es';

const languageCode = getLocales()[0]?.languageCode ?? 'es';

/** Spanish by default; English when the phone is set to English. */
export const strings: Strings = languageCode === 'en' ? en : es;
export const languageName = languageCode === 'en' ? 'English' : 'Español';

/** Replaces {key} placeholders: fmt('cierra en {h} h', { h: 4 }). */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
