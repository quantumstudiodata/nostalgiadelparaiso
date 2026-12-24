import { revalidateTag, unstable_cache } from "next/cache";
import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Public pages read the database through `db`, which keeps each answer in Next's cache. Visitors and
 * search robots then rarely touch the database, so it can sleep (the hosting plan bills the hours it is awake).
 * Every change made from the panel or edit mode calls refreshSiteData(), so edits still show at once.
 */
export const SITE_DATA_TAG = "site-data";
// Safety net: even without edits, cached answers are refreshed after this many seconds.
// Only the page views ("Lo más leído") change on their own, so those are refreshed every hour.
const MAX_AGE = 24 * 60 * 60;
const VIEWS_MAX_AGE = 60 * 60;

type ReadMethod = "findMany" | "findFirst" | "findUnique" | "count" | "groupBy";
type Model = "post" | "category" | "writer" | "siteBlock" | "pageView" | "comment";
export type CachedDb = { [M in Model]: Pick<PrismaClient[M], Extract<ReadMethod, keyof PrismaClient[M]>> };

// Dates survive the cache: they are stored as { __date: iso } and revived on the way out.
function encode(value: unknown) {
  return JSON.stringify(value, function (this: Record<string, unknown>, key, val) {
    const raw = this[key];
    return raw instanceof Date ? { __date: raw.toISOString() } : val;
  });
}

function decode<T>(text: string): T {
  return JSON.parse(text, (_key, val) =>
    val && typeof val === "object" && typeof val.__date === "string" && Object.keys(val).length === 1 ? new Date(val.__date) : val,
  );
}

const query = async (model: Model, method: ReadMethod, args: string) => {
  const delegate = prisma[model] as unknown as Record<ReadMethod, (a: unknown) => Promise<unknown>>;
  return encode(await delegate[method](decode(args)));
};
const readContent = unstable_cache(query, ["db-read"], { tags: [SITE_DATA_TAG], revalidate: MAX_AGE });
const readViews = unstable_cache(query, ["db-read-views"], { tags: [SITE_DATA_TAG], revalidate: VIEWS_MAX_AGE });

export const db = new Proxy({} as CachedDb, {
  get: (_target, model: Model) =>
    new Proxy(
      {},
      {
        get: (_t, method: ReadMethod) => async (args?: unknown) => decode(await (model === "pageView" ? readViews : readContent)(model, method, encode(args ?? {}))),
      },
    ),
});

/** Call after any change to content the public pages show. */
export function refreshSiteData() {
  revalidateTag(SITE_DATA_TAG, { expire: 0 });
}
