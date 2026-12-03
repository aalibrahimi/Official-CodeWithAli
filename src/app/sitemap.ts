import type { MetadataRoute } from "next";
import { getAllPosts } from "@/content/blog";
import { getAllIssues } from "@/content/newsletter";
import { languageAlternates, localizedUrl } from "@/lib/seo";
import { LOCALES, SITE } from "@/lib/site";

type Frequency = MetadataRoute.Sitemap[number]["changeFrequency"];

/** Pages that exist in every language, with how much they matter relative to each other. */
const PAGES: { path: string; priority: number; changeFrequency: Frequency }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
  { path: "/services/web-development", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/mobile-app-development", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/UI/UX-Design", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/E-Commerse", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/seo-optimization", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/Web-hosting", priority: 0.8, changeFrequency: "monthly" },
  { path: "/costsimulator", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/newsletter", priority: 0.4, changeFrequency: "monthly" },
  { path: "/merchandise", priority: 0.3, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

/** Demo sites that live outside the language folders. */
const TEMPLATES = ["", "/dental", "/restaurant", "/law", "/real-estate", "/fashion", "/construction", "/saas", "/boutique"];

/**
 * One sitemap entry per language for a page, each listing its translations.
 * @param path - Page path without the locale, starting with "/".
 * @param priority - Relative importance from 0 to 1.
 * @param changeFrequency - How often the page is expected to change.
 * @param lastModified - When the page last changed, if known.
 * @returns The entries for all languages of that page.
 */
function entriesFor(
  path: string,
  priority: number,
  changeFrequency: Frequency,
  lastModified?: Date,
): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: localizedUrl(locale, path),
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages: languageAlternates(path) },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.flatMap((p) => entriesFor(p.path, p.priority, p.changeFrequency));
  const posts = getAllPosts().flatMap((post) =>
    entriesFor(`/blog/${post.slug}`, 0.6, "monthly", new Date(post.updated ?? post.date)),
  );
  const issues = getAllIssues().flatMap((issue) =>
    entriesFor(`/newsletter/${issue.slug}`, 0.3, "yearly", new Date(issue.date)),
  );
  const templates: MetadataRoute.Sitemap = TEMPLATES.map((t) => ({
    url: `${SITE.url}/templates${t}`,
    changeFrequency: "monthly",
    priority: 0.4,
  }));
  return [...pages, ...posts, ...issues, ...templates];
}
