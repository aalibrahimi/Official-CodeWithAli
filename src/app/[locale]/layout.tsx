import { routing } from "@/i18n/routing";
import { Navbar } from "@/MyComponents/Navbar";
import Footer from "@/MyComponents/Footer";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getLangDir } from "rtl-detect";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE } from "@/lib/site";

/**
 * Structured data that tells search engines who the studio is, where it is based,
 * what it offers and that it used to be called CodeWithAli.
 * @param locale - Language of the page, used for the page URL.
 * @param description - The studio description in that language.
 * @returns A JSON-LD graph as a plain object.
 */
function studioJsonLd(locale: string, description: string) {
  const services = [
    "Website development",
    "Web application development",
    "Mobile app development",
    "UI/UX design",
    "E-commerce development",
    "SEO optimization",
    "Web hosting and maintenance",
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.url}/#studio`,
        name: SITE.name,
        alternateName: SITE.formerName,
        description,
        url: `${SITE.url}/${locale}`,
        logo: `${SITE.url}${SITE.logo}`,
        image: `${SITE.url}/og.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.locality,
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
        areaServed: ["San Jose", "San Francisco Bay Area", "United States", "Worldwide"],
        knowsLanguage: ["en", "es", "ar", "nl"],
        sameAs: SITE.socials,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        alternateName: SITE.formerName,
        url: SITE.url,
        inLanguage: ["en", "es", "ar", "nl"],
        publisher: { "@id": `${SITE.url}/#studio` },
      },
    ],
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {

   // Ensure that the incoming `locale` is valid
   const { locale } = await params;
   if (!hasLocale(routing.locales, locale)) {
     notFound();
   }
   // Lets next-intl render statically generated pages (blog posts, newsletter issues)
   setRequestLocale(locale);
    // Checks if the language is RTL (right to left) or not
  const direction = getLangDir(locale);
  const seo = await getTranslations({ locale, namespace: "Seo" });
  const jsonLd = studioJsonLd(locale, seo("home.description"));

  return (
    // Override HTML attributes from the parent layout
    <html lang={locale} dir={direction} suppressHydrationWarning> 
      <body>
        <script
          type="application/ld+json"
          // Static data built on the server above, no user input involved.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 w-full bg-black/10">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>

      </body>
    </html>
  );
}
