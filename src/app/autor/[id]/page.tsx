import { WriterView } from "@/components/pages/writer";

export { generateMetadata } from "@/components/pages/writer";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or once a day.
export const revalidate = 86400;

// Each address is built on its first visit and then kept.
export function generateStaticParams() {
  return [];
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <WriterView params={params} />;
}
