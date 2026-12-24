import { TermsView } from "@/components/pages/terms";

export { metadata } from "@/components/pages/terms";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page() {
  return <TermsView live />;
}
