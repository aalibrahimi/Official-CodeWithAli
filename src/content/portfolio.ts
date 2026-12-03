/**
 * Portfolio entries, newest first. Text that visitors read (the kind label and the
 * one-line summary) lives in messages/*.json under "Portfolio.kinds" and
 * "Portfolio.items" so every language has its own version.
 *
 * To add a project: put a 4:3 screenshot in /public/portfolio, add an entry here,
 * then add its summary under "Portfolio.items.<slug>" in each messages file.
 */
export type PortfolioKind = "web" | "saas" | "product" | "app" | "design" | "store";

export type PortfolioProject = {
  /** Key used for the summary in the messages files. */
  slug: string;
  /** Project or client name, shown as written in every language. */
  title: string;
  /** Which label from "Portfolio.kinds" to show. */
  kind: PortfolioKind;
  /** Screenshot path under /public. */
  image: string;
  /** Live address. Leave null while a site is offline so visitors never land on an error page. */
  url: string | null;
};

export const PORTFOLIO: PortfolioProject[] = [
  { slug: "revora", title: "Revora", kind: "saas", image: "/portfolio/revora.jpg", url: "https://revora-site-seven.vercel.app/" },
  { slug: "takeover", title: "Takeover", kind: "product", image: "/portfolio/takeover.jpg", url: "https://takeover-b2-b.vercel.app/" },
  { slug: "noir", title: "NOIR Detailing House", kind: "web", image: "/portfolio/noir.jpg", url: "https://noir-detailing.vercel.app/" },
  { slug: "emma", title: "Emma Ross", kind: "web", image: "/portfolio/emma.jpg", url: "https://emmas-portfolio-five.vercel.app/" },
  { slug: "knoz", title: "Knoz Al-Najah", kind: "web", image: "/knoz_website.png", url: "https://www.knozalnajah.com/en" },
  { slug: "simplicity", title: "Simplicity", kind: "app", image: "/portfolio/simplicity.jpg", url: "https://www.simplicityfunds.co/" },
  { slug: "harsh", title: "Harshdeep Nehra", kind: "design", image: "/portfolio/harsh.jpg", url: "https://hnehradesign.com/" },
  { slug: "reggaeeli", title: "Reggaeeli", kind: "web", image: "/reggaeeli_website.png", url: "https://reggaeeli.codewithali.com/" },
  // The four below are offline as of December 2026 (expired certificate or lapsed domain).
  // Put the address back in `url` once each site loads again.
  { slug: "phantom", title: "Phantom Forge", kind: "store", image: "/phantom.png", url: null },
  { slug: "merged", title: "Merged Construction", kind: "web", image: "/knozorion_website.png", url: null },
  { slug: "iraqi", title: "Iraqi Sweets", kind: "web", image: "/iraqisweets_website.png", url: null },
  { slug: "mario", title: "Mario's Hauling", kind: "web", image: "/marioshauling_website.png", url: null },
];
