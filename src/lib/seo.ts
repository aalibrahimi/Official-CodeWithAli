import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { DEFAULT_LOCALE, LOCALES, SITE } from "@/lib/site";

/**
 * Absolute URL of a page in one language.
 * @param locale - Language code, one of LOCALES (for example "en").
 * @param path - Page path without the locale, starting with "/" ("/" for the home page).
 * @returns The full URL, for example https://www.codewithali.com/en/portfolio.
 */
export function localizedUrl(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  return `${SITE.url}/${locale}${clean}`;
}

/**
 * The hreflang map for a page: one URL per language plus x-default.
 * Search engines use it to show each visitor the version in their language.
 * @param path - Page path without the locale, starting with "/".
 * @returns An object keyed by language code, ready for Next's `alternates.languages`.
 */
export function languageAlternates(path: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of LOCALES) map[locale] = localizedUrl(locale, path);
  map["x-default"] = localizedUrl(DEFAULT_LOCALE, path);
  return map;
}

/**
 * Build the metadata for one page: title, description, canonical URL, hreflang links
 * and social sharing tags.
 * @param options - What the page needs.
 * @param options.locale - Language of the page being rendered.
 * @param options.path - Page path without the locale, starting with "/".
 * @param options.title - Page title without the brand name; the brand is appended here.
 * @param options.description - One or two sentences shown under the title in search results.
 * @param options.index - Set to false to keep the page out of search results.
 * @returns A Next.js Metadata object.
 */
export function buildMetadata(options: {
  locale: string;
  path: string;
  title: string;
  description: string;
  index?: boolean;
}): Metadata {
  const { locale, path, title, description, index = true } = options;
  const url = localizedUrl(locale, path);
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    robots: index ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url,
      locale,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${SITE.name}, web design and development studio` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.png"] },
  };
}

/**
 * Create a `generateMetadata` function for a route, reading its title and description
 * from the "Seo" section of the message files so every language gets its own text.
 * @param key - Entry under "Seo" in messages/*.json, for example "portfolio".
 * @param path - Page path without the locale, starting with "/".
 * @param index - Set to false to keep the page out of search results.
 * @returns An async function Next.js calls with the route params.
 */
export function pageMetadata(key: string, path: string, index = true) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Seo" });
    return buildMetadata({
      locale,
      path,
      title: t(`${key}.title`),
      description: t(`${key}.description`),
      index,
    });
  };
}
