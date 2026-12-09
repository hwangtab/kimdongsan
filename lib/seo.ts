import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { href, LOCALES, OG_LOCALE, type Locale } from "@/lib/i18n";

export type SocialImage = {
  url: string;
  width: number;
  height: number;
  /** Alt text per locale; a card for /ja should not announce Korean copy. */
  alt?: string | Record<Locale, string>;
};

function imageAlt(image: SocialImage, locale: Locale) {
  if (!image.alt) return undefined;
  return typeof image.alt === "string" ? image.alt : image.alt[locale];
}

export const DEFAULT_IMAGE: SocialImage = {
  url: "/images/og/home.jpg",
  width: 1200,
  height: 630,
  alt: {
    ko: "김동산과 블루이웃 — 정규 1집 《김동산과 블루이웃》",
    en: "Kim Dongsan & Blueeewoot — debut album",
    ja: "キム・ドンサンとブルーイーウット — 1stアルバム",
  },
};

/**
 * Route-specific cards built by `npm run assets:og`. They share one 1200×630
 * frame so a link preview always reads as the same site.
 */
export const OG_IMAGES: Record<
  "home" | "album" | "about" | "live" | "press" | "gallery" | "contact",
  SocialImage
> = {
  home: DEFAULT_IMAGE,
  album: {
    url: "/images/og/album.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "정규 1집 《김동산과 블루이웃》 — 8트랙, 45:05",
      en: "Debut album — 8 tracks, 45:05",
      ja: "1stアルバム — 8トラック、45:05",
    },
  },
  about: {
    url: "/images/og/about.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "출장작곡가 김동산 — 2010년부터 이어온 방식",
      en: "Kim Dongsan, song-commissioning songwriter — the method since 2010",
      ja: "出張作曲家キム・ドンサン — 2010年から続く方法",
    },
  },
  live: {
    url: "/images/og/live.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "2026년 12월 4일 청년문화공간 ju 발매 쇼케이스",
      en: "Album release showcase, Youth Culture Space ju, 4 December 2026",
      ja: "2026年12月4日 青年文化空間 ju 発売ショーケース",
    },
  },
  press: {
    url: "/images/og/press.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "김동산과 블루이웃 프레스킷 — 바이오·인용·보도",
      en: "Kim Dongsan & Blueeewoot press kit — bio, quotes, coverage",
      ja: "キム・ドンサンとブルーイーウット プレスキット — バイオ・引用・報道",
    },
  },
  gallery: {
    url: "/images/og/gallery.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "2018년 사진 아카이브 — 롱플레이어와 수원 공연장",
      en: "2018 photo archive — Long Player and Suwon venues",
      ja: "2018年の写真アーカイブ — ロングプレイヤーと水原の公演場",
    },
  },
  contact: {
    url: "/images/og/contact.jpg",
    width: 1200,
    height: 630,
    alt: {
      ko: "김동산과 블루이웃 부킹·인터뷰 문의 — 스튜디오 놀",
      en: "Kim Dongsan & Blueeewoot booking and press — Studio NOL",
      ja: "キム・ドンサンとブルーイーウット ブッキング・インタビュー — スタジオ・ノル",
    },
  },
};

/**
 * One place for the metadata every route needs. Building the OpenGraph and
 * Twitter blocks by hand per page is how the child routes ended up inheriting
 * the home page's title on social cards, so they all go through here.
 *
 * `path` is locale-less ("/album"); `href()` adds the locale prefix.
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image = DEFAULT_IMAGE,
  type = "website",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: SocialImage;
  type?: "website" | "article" | "profile";
}): Metadata {
  const canonical = href(locale, path);
  const ko = href("ko", path);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l, href(l, path)])),
        "x-default": ko,
      },
    },
    openGraph: {
      type,
      url: `${SITE.url}${canonical}`,
      siteName:
        locale === "ko" ? SITE.name : locale === "ja" ? SITE.nameJa : SITE.nameEn,
      locale: OG_LOCALE[locale],
      title,
      description,
      images: [{ ...image, alt: imageAlt(image, locale) }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
