import { HomeView } from "@/components/pages/home";

export { generateMetadata } from "@/components/pages/home";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page() {
  return <HomeView live />;
}
