import { db } from "@/lib/cached-db";

export async function getSiteBlock<T = Record<string, string>>(id: string): Promise<T> {
  const block = await db.siteBlock.findUnique({ where: { id } });
  return (block?.fields as T) ?? ({} as T);
}
