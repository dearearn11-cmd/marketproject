"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { ResourceCard, type ResourceCardData } from "@/components/resource-card";
import { platforms } from "@/lib/platforms";

const resources: ResourceCardData[] = [
  { id: 1, title: "Nova Permissions", creator: "CipherStudios", platform: "Minecraft", category: "Plugins", rating: 4.9, downloads: "28.4K", price: 12.99, accent: "from-violet-600 to-fuchsia-500" },
  { id: 2, title: "Prism Lobby Config", creator: "Northstar", platform: "Minecraft", category: "Configurations", rating: 4.8, downloads: "16.2K", price: 8.49, accent: "from-cyan-500 to-blue-700" },
  { id: 3, title: "Astra Storefront", creator: "PixelFoundry", platform: "Gaming Websites", category: "Storefront Templates", rating: 5, downloads: "9.8K", price: 49, accent: "from-orange-500 to-pink-600" },
  { id: 4, title: "Queue Optimizer", creator: "Bytecraft", platform: "Roblox", category: "Scripts", rating: 4.7, downloads: "21.1K", price: null, accent: "from-emerald-400 to-teal-700" },
  { id: 5, title: "Midnight Rank UI", creator: "Kinetic", platform: "Fortnite", category: "UI", rating: 4.9, downloads: "12.7K", price: 19.99, accent: "from-indigo-500 to-purple-800" },
  { id: 6, title: "Vault Essentials", creator: "CoreForge", platform: "Minecraft", category: "Plugins", rating: 4.6, downloads: "34.5K", price: null, accent: "from-sky-400 to-indigo-700" },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute left-1/2 top-0 h-72 w-[800px] -translate-x-1/2 rounded-full bg-violet-700/10 blur-[100px]" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 text-center sm:py-20 lg:px-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-400">The gaming creator marketplace</p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">Find resources that move your project forward.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">Discover trusted plugins, setups, scripts, websites and digital assets from independent gaming creators.</p>
          <form action="/resources" className="mx-auto mt-8 flex max-w-2xl items-center rounded-xl border border-white/10 bg-white/[0.055] p-1.5 shadow-2xl shadow-black/40">
            <Search className="ml-3 h-5 w-5 shrink-0 text-slate-500" />
            <input name="q" className="h-12 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-slate-500" placeholder="Search resources, creators or categories..." aria-label="Search resources" />
            <button type="submit" className="h-10 rounded-lg bg-violet-600 px-5 text-sm font-semibold hover:bg-violet-500">Search</button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Browse by platform</p>
            <h2 className="mt-2 text-2xl font-bold">Explore communities</h2>
          </div>
          <Link href="/resources" className="text-sm text-violet-300 hover:text-violet-200">View all resources</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {platforms.map((platform) => (
            <Link key={platform.slug} href={`/games/${platform.slug}`} className="group rounded-xl border border-white/[0.08] bg-[#12131b] p-4 transition hover:-translate-y-1 hover:border-white/20">
              <span className="block h-9 w-9 rounded-lg" style={{ backgroundColor: `${platform.accent}22`, boxShadow: `inset 0 0 0 1px ${platform.accent}55` }} />
              <span className="mt-3 block text-sm font-semibold leading-tight">{platform.name}</span>
              <span className="mt-1 block text-xs text-slate-500">{platform.categories.length} categories</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 lg:px-8">
        <div className="flex items-end justify-between border-b border-white/[0.07] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Featured</p>
            <h2 className="mt-2 text-2xl font-bold">Popular resources</h2>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
        </div>
      </section>
    </main>
  );
}
