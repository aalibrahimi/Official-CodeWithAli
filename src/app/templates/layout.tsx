/**
 * /templates layout — intentionally lives outside [locale] so each
 * demo template stands on its own without the Atlas Studio navbar
 * or footer. A prospect landing here sees what the finished site
 * would look like in their hands.
 */
import "../[locale]/globals.css";

export const metadata = {
  title: "Template Gallery — Atlas Studio",
  description:
    "Eight production-ready industry templates built by Atlas Studio. Click any to preview the full flow — home, inner pages, checkout.",
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-white antialiased">{children}</div>;
}
