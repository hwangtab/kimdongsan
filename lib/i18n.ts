import { ko, type Dictionary } from "@/messages/ko";
import { en } from "@/messages/en";
import { ja } from "@/messages/ja";

export const LOCALES = ["ko", "en", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ko";

/** For <html lang> and og:locale, which are not the same string. */
export const HTML_LANG: Record<Locale, string> = {
  ko: "ko",
  en: "en",
  ja: "ja",
};

export const OG_LOCALE: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  ja: "ja_JP",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  if (locale === "en") return en;
  if (locale === "ja") return ja;
  return ko;
}

export type Localized<T> = { ko: T; en: T; ja?: T };

export function t<T>(locale: Locale, value: Localized<T>): T {
  return value[locale] ?? value.en;
}

export function href(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

/** Every other locale, in the order the switcher shows them. */
export function otherLocales(locale: Locale): Locale[] {
  return LOCALES.filter((l) => l !== locale);
}

/** For the `x` / `xEn` / `xJa` field triples in `data/`. */
export function field<T>(locale: Locale, ko: T, en: T, ja?: T): T {
  if (locale === "ko") return ko;
  if (locale === "ja") return ja ?? en;
  return en;
}

/**
 * Titles keep the Korean original alongside the Japanese rendering, so a
 * reader of /ja can match the song to the album credits and streaming pages.
 */
export function tTitle(
  locale: Locale,
  ko: string,
  en: string,
  ja: string,
): string {
  if (locale === "ko") return ko;
  if (locale === "ja") return `${ja}（${ko}）`;
  return en;
}
