import { HomeView } from "@/components/pages/home";

export { generateMetadata } from "@/components/pages/home";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or once a day.
export const revalidate = 86400;

export default function Page() {
  return <HomeView />;
}
