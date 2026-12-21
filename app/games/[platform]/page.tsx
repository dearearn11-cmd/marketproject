import { notFound } from "next/navigation";
import Link from "next/link";
import { getPlatform, slugify } from "@/lib/platforms";

export default function PlatformPage({ params }: { params: { platform: string } }) {
  const platform = getPlatform(params.platform);
  if (!platform) notFound();

  return (
    <main className="mx-auto min-h-[70vh] max-w-[1440px] px-5 py-12 lg:px-8">
      <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-transparent p-7 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: platform.accent }}>Gaming platform</p>
        <h1 className="mt-3 text-4xl font-bold">{platform.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Browse resources and creator tools for {platform.name}.</p>
      </div>
      <h2 className="mt-10 text-xl font-bold">Categories</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {platform.categories.map((category) => (
          <Link key={category} href={`/resources/${platform.slug}/${slugify(category)}`} className="rounded-xl border border-white/[0.08] bg-[#12131b] p-5 transition hover:border-violet-500/40 hover:bg-violet-500/[0.05]">
            <span className="font-semibold">{category}</span>
            <span className="mt-2 block text-xs text-slate-500">Browse listings</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
