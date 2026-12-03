/**
 * Single source of truth for brand and site-wide facts.
 * The studio trades as Atlas Studio and still lives on the codewithali.com domain.
 */
export const SITE = {
  name: "Atlas Studio",
  formerName: "CodeWithAli",
  url: "https://www.codewithali.com",
  logo: "/codewithali.png",
  locality: "San Jose",
  region: "CA",
  country: "US",
  socials: [
    "https://github.com/CodeWithAli-Co",
    "https://www.instagram.com/officialcodewithali/",
    "https://www.linkedin.com/company/codewithali-co",
  ],
} as const;

export const LOCALES = ["en", "es", "ar", "nl"] as const;
export const DEFAULT_LOCALE = "en";
