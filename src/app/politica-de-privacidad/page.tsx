import { PrivacyView } from "@/components/pages/privacy";

export { metadata } from "@/components/pages/privacy";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or once a day.
export const revalidate = 86400;

export default function Page() {
  return <PrivacyView />;
}
