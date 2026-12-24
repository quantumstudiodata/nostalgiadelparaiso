import { PrivacyView } from "@/components/pages/privacy";

export { metadata } from "@/components/pages/privacy";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page() {
  return <PrivacyView live />;
}
