import { pageMetadata } from "@/lib/seo";
import HomePage from "./home-client";

// The home page is a client component, so its search metadata lives in this wrapper.
export const generateMetadata = pageMetadata("home", "/");

export default function Page() {
  return <HomePage />;
}
