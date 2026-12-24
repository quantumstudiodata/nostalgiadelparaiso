import { AboutView } from "@/components/pages/about";

export { generateMetadata } from "@/components/pages/about";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page() {
  return <AboutView live />;
}
