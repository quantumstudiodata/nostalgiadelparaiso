import { BlogView } from "@/components/pages/blog";

export { generateMetadata } from "@/components/pages/blog";

// Saved copy for visitors and robots: rebuilt after an edit (refreshSiteData) or every hour ("Lo más leído").
// Searches, categories and "Cargar más" are answered by /vivo/blog.
export const revalidate = 3600;

export default function Page() {
  return <BlogView />;
}
