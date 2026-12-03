import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// The page itself is a client component, so its search metadata lives here.
export const generateMetadata = pageMetadata("mobile", "/services/mobile-app-development");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
