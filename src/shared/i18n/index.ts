import es from "./es.json";
import en from "./en.json";

export type Locale = "es" | "en";
export type Dictionary = typeof es;

export const DEFAULT_LOCALE: Locale = "es";

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale];
}

export function getIntlLocale(locale: Locale): string {
  return locale === "en" ? "en-US" : "es-ES";
}

export function getLocalePath(locale: Locale): string {
  return locale === "en" ? "/en/" : "/";
}
