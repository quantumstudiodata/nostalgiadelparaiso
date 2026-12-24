import type { NextConfig } from "next";

// Old Wix addresses (bookmarked or indexed by Google) keep working on the new site.
const wixRedirects = [
  { source: "/mi-blog", destination: "/blog" },
  { source: "/mi-blog/categories/voces-del-sur", destination: "/blog?categoria=voces-del-sur" },
  { source: "/mi-blog/categories/:category*", destination: "/blog" },
  { source: "/mi-blog/:path*", destination: "/blog" },
  { source: "/post/:slug", destination: "/blog/:slug" },
  { source: "/acerca-de", destination: "/acerca-de-nosotros" },
  { source: "/voces-del-sur", destination: "/blog?categoria=voces-del-sur" },
  { source: "/cultura-de-paz", destination: "/blog?categoria=cultura-de-paz" },
  { source: "/taller-olas-de-pleamar", destination: "/blog?categoria=olas-de-pleamar" },
  { source: "/taller-alumnos", destination: "/blog?categoria=nostalgia-del-paraiso" },
  { source: "/entradas-%C3%A1ngeles-nava", destination: "/blog?categoria=blog-angeles-nava" },
  { source: "/t%C3%A9rminos-y-condiciones", destination: "/terminos-y-condiciones" },
  { source: "/pol%C3%ADtica-de-privacidad", destination: "/politica-de-privacidad" },
].map((r) => ({ ...r, permanent: true }));

// Public pages are saved and handed out as they are. Only whoever is signed in (or filters the blog) gets
// the version under /vivo, which is built on each request. See src/lib/edit-mode.ts.
const sessionCookies = ["__Secure-authjs.session-token", "__Secure-authjs.session-token.0", "authjs.session-token", "authjs.session-token.0"];
const publicPages = ["/", "/blog", "/blog/:slug", "/autor/:id", "/acerca-de-nosotros", "/terminos-y-condiciones", "/politica-de-privacidad"];
const live = (source: string) => (source === "/" ? "/vivo" : `/vivo${source}`);
const liveRewrites = [
  ...publicPages.flatMap((source) => sessionCookies.map((key) => ({ source, has: [{ type: "cookie" as const, key }], destination: live(source) }))),
  ...["q", "categoria", "pagina"].map((key) => ({ source: "/blog", has: [{ type: "query" as const, key }], destination: "/vivo/blog" })),
];

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: liveRewrites, afterFiles: [], fallback: [] };
  },
  async redirects() {
    return [
      // One address for Google: www.nostalgiadelparaiso.com goes to nostalgiadelparaiso.com.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.nostalgiadelparaiso.com" }],
        destination: "https://nostalgiadelparaiso.com/:path*",
        permanent: true,
      },
      ...wixRedirects,
    ];
  },
};

export default nextConfig;
