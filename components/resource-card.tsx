import { Download, Star } from "lucide-react";
import Link from "next/link";

export type ResourceCardData = {
  id: number;
  title: string;
  creator: string;
  platform: string;
  category: string;
  rating: number;
  downloads: string;
  price: number | null;
  accent: string;
};

export function ResourceCard({ resource }: { resource: ResourceCardData }) {
  return (
    <Link href={`/resources/${resource.id}`} className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#12131b] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20">
      <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${resource.accent}`}>
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-16 w-16 rotate-12 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-sm transition duration-300 group-hover:rotate-6 group-hover:scale-110" />
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="truncate font-semibold">{resource.title}</h3>
          <span className="shrink-0 rounded-md bg-violet-500/10 px-2 py-1 text-[10px] font-medium text-violet-300">{resource.category}</span>
        </div>
        <p className="mt-1.5 text-xs text-slate-500">by <span className="text-slate-400">{resource.creator}</span></p>
        <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1 text-amber-400"><Star className="h-3.5 w-3.5 fill-current" /><span className="text-slate-300">{resource.rating}</span></span>
            <span className="flex items-center gap-1"><Download className="h-3.5 w-3.5" />{resource.downloads}</span>
          </div>
          <span className={`text-sm font-bold ${resource.price === null ? "text-emerald-400" : "text-white"}`}>{resource.price === null ? "Free" : `$${resource.price.toFixed(2)}`}</span>
        </div>
      </div>
    </Link>
  );
}
