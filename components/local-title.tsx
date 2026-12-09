import { tTitle, type Locale } from "@/lib/i18n";

/**
 * Song titles on /ja carry the Korean original. The two faces are pixel fonts
 * drawn on a 16px grid, and mixing them inside one text run puts the Hangul at
 * a fractional offset, where its 1px strokes blur together. Giving the original
 * its own line keeps both runs on whole pixels.
 */
export function LocalTitle({
  locale,
  ko,
  en,
  ja,
  originalClassName = "mt-1 block text-[16px] leading-tight text-muted",
}: {
  locale: Locale;
  ko: string;
  en: string;
  ja: string;
  originalClassName?: string;
}) {
  if (locale === "ja") {
    return (
      <>
        {ja}
        <span className={`ko ${originalClassName}`}>{ko}</span>
      </>
    );
  }
  return <>{tTitle(locale, ko, en, ja)}</>;
}
