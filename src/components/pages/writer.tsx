import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/cached-db";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { PostRow } from "@/components/site/wix-blog";

async function getWriter(id: string) {
  return db.writer.findUnique({ where: { id } });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const writer = await getWriter((await params).id);
  return writer ? { title: writer.name, description: writer.bio ?? undefined } : {};
}

export async function WriterView({ params, live = false }: { params: Promise<{ id: string }>; live?: boolean }) {
  const writer = await getWriter((await params).id);
  if (!writer) notFound();

  const posts = await db.post.findMany({
    where: { writerId: writer.id, status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 12,
    include: { category: true, writer: true, _count: { select: { comments: true } } },
  });

  return (
    <>
      <SiteHeader live={live} />
      <div className="max-w-[1040px] mx-auto w-full px-5 md:px-10 pt-8 pb-24">
        <div className="h-[160px] md:h-[240px] rounded-[10px] overflow-hidden bg-lilac">
          {writer.coverUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={writer.coverUrl} alt="" className="w-full h-full object-cover" />
          )}
        </div>
        <div className="-mt-14 px-4 md:px-8 flex flex-col items-center md:items-start text-center md:text-left">
          {writer.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={writer.avatarUrl} alt="" className="w-28 h-28 rounded-full object-cover border-4 border-white bg-white" />
          ) : (
            <span className="w-28 h-28 rounded-full border-4 border-white bg-mist flex items-center justify-center font-playfair text-[40px]">
              {writer.name.slice(0, 1).toUpperCase()}
            </span>
          )}
          <h1 className="mt-3 font-playfair text-[28px] leading-tight">{writer.name}</h1>
          {writer.bio && <p className="mt-3 max-w-[640px] text-[15px] leading-[1.7] whitespace-pre-line text-neutral-700">{writer.bio}</p>}
        </div>

        <h2 className="mt-12 font-cormorant font-semibold text-[21px] tracking-[0.04em] mb-3">Entradas recientes</h2>
        {posts.length === 0 ? (
          <p className="text-sm text-neutral-600 border border-mist p-6">Todavía no hay entradas publicadas.</p>
        ) : (
          <div className="flex flex-col pt-px">
            {posts.map((post) => (
              <PostRow key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
      <SiteFooter live={live} />
    </>
  );
}
