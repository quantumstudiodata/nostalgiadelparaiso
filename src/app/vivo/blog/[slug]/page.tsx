import { PostView } from "@/components/pages/post";

export { generateMetadata } from "@/components/pages/post";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <PostView params={params} live />;
}
