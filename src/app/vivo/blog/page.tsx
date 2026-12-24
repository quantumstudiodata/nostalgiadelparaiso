import { BlogView, type BlogFilters } from "@/components/pages/blog";

export { generateMetadata } from "@/components/pages/blog";

// The blog with a search, a category or more entries, and for whoever is signed in.
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<BlogFilters> }) {
  return <BlogView filters={await searchParams} live />;
}
