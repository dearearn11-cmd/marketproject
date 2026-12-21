import { notFound } from "next/navigation";
import { getPlatform, slugify } from "@/lib/platforms";

export default function CategoryPage({ params }: { params: { platform: string; category: string } }) {
  const platform = getPlatform(params.platform);
  const category = platform?.categories.find((item) => slugify(item) === params.category);
  if (!platform || !category) notFound();

  return (
    <main className="mx-auto min-h-[70vh] max-w-[1440px] px-5 py-12 lg:px-8">
      <p className="text-sm text-violet-300">{platform.name}</p>
      <h1 className="mt-2 text-4xl font-bold">{category}</h1>
      <div className="mt-8 grid gap-4 rounded-xl border border-dashed border-white/10 py-20 text-center">
        <p className="text-sm text-slate-500">No listings are available yet.</p>
      </div>
    </main>
  );
}
