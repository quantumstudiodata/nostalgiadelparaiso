import { cookies } from "next/headers";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { isManager } from "@/lib/permissions";

export const PREVIEW_COOKIE = "ndp_preview";

/** True while a manager chose "Ver mi página" to see the site as visitors do. */
export async function isPreviewing() {
  return (await cookies()).get(PREVIEW_COOKIE)?.value === "1";
}

/**
 * Public pages exist twice: the saved copy every visitor and robot gets (live = false), and the one under
 * /vivo built on each request for whoever is signed in (live = true, see the rewrites in next.config.ts).
 * The saved copy must never read cookies: doing so would make Next build it again on every visit.
 */
export type Live = { live?: boolean };
export const sessionFor = (live: boolean) => (live ? auth() : Promise.resolve(null));

/** Pencils and edit bars show only to managers who are not previewing. */
export async function canEditSite(session: Session | null) {
  return !!session && isManager(session.user?.role) && !(await isPreviewing());
}
