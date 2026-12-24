import { TermsView } from "@/components/pages/terms";

export { metadata } from "@/components/pages/terms";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or once a day.
export const revalidate = 86400;

export default function Page() {
  return <TermsView />;
}
