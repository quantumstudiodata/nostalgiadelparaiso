import { AboutView } from "@/components/pages/about";

export { generateMetadata } from "@/components/pages/about";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or once a day.
export const revalidate = 86400;

export default function Page() {
  return <AboutView />;
}
