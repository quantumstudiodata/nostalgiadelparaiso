import { WriterView } from "@/components/pages/writer";

export { generateMetadata } from "@/components/pages/writer";

// Same page for whoever is signed in: with their name, their drafts and the edit pencils.
export const dynamic = "force-dynamic";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <WriterView params={params} live />;
}
