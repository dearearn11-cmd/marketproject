"use client";

import { ChevronRight, Search, ShieldCheck, TrendingUp, Users } from "lucide-react";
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

const stats = [
  { icon: Users, value: "48K+", label: "Creators & buyers" },
  { icon: TrendingUp, value: "12K+", label: "Active listings" },
  { icon: ShieldCheck, value: "100%", label: "Secure checkout" },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(124,58,237,.16),transparent_28%),radial-gradient(circle_at_85%_30%,rgba(14,165,233,.10),transparent_24%)]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-14 lg:grid-cols-[1fr_420px] lg:px-8 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Community marketplace for game creators
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Everything you need to build, launch and grow.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Discover premium resources, custom services and trusted creators across the games and tools you build with.
            </p>
            <form action="/resources" className="mt-8 flex max-w-2xl items-center rounded-xl border border-white/[0.12] bg-[#11121a] p-1.5 shadow-[0_20px_60px_rgba(0,0,0,.45)]">
              <Search className="ml-3 h-5 w-5 shrink-0 text-slate-500" />
              <input name="q" className="h-12 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-slate-500" placeholder="Search resources, creators or categories..." aria-label="Search resources" />
              <button type="submit" className="h-10 rounded-lg bg-violet-600 px-5 text-sm font-semibold hover:bg-violet-500">Search</button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              {["Minecraft plugins", "Roblox scripts", "Storefront templates", "Discord bots"].map((term) => (
                <Link key={term} href="/resources" className="rounded-full border border-white/[0.08] px-3 py-1.5 text-slate-400 hover:border-violet-400/40 hover:text-slate-200">{term}</Link>
              ))}
            </div>
          </div>
          <div className="hidden rounded-2xl border border-white/[0.08] bg-[#101119]/80 p-5 lg:block">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Marketplace activity</p>
              <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-400">LIVE</span>
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Nova Permissions", "Minecraft", "$12.99"],
                ["Astra Storefront", "Websites", "$49.00"],
                ["Queue Optimizer", "Roblox", "Free"],
              ].map(([title, platform, price]) => (
                <div key={title} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                  <div className="h-11 w-11 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs text-slate-500">{platform}</p>
                  </div>
                  <span className="text-xs font-semibold">{price}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg bg-white/[0.035] px-2 py-3 text-center">
                  <stat.icon className="mx-auto h-4 w-4 text-violet-400" />
                  <p className="mt-1 text-sm font-bold">{stat.value}</p>
                  <p className="text-[9px] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.07] bg-[#0d0e15]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Platforms</p>
              <h2 className="mt-2 text-2xl font-bold">Browse communities</h2>
            </div>
            <Link href="/resources" className="hidden items-center gap-1 text-sm text-violet-300 hover:text-violet-200 sm:flex">All resources <ChevronRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {platforms.map((platform) => (
              <Link key={platform.slug} href={`/games/${platform.slug}`} className="group rounded-xl border border-white/[0.08] bg-[#13141d] p-4 transition hover:-translate-y-1 hover:border-violet-400/40">
                <span className="block h-9 w-9 rounded-lg" style={{ backgroundColor: `${platform.accent}22`, boxShadow: `inset 0 0 0 1px ${platform.accent}55` }} />
                <span className="mt-3 block text-sm font-semibold leading-tight">{platform.name}</span>
                <span className="mt-1 block text-xs text-slate-500">{platform.categories.length} categories</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8">
        <div className="flex items-end justify-between border-b border-white/[0.07] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Featured</p>
            <h2 className="mt-2 text-2xl font-bold">Popular resources</h2>
          </div>
          <Link href="/resources" className="text-sm text-violet-300 hover:text-violet-200">View all</Link>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
        </div>
      </section>

      <section className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Sell with Vertex</p>
            <h2 className="mt-2 text-2xl font-bold">Turn your work into a storefront.</h2>
            <p className="mt-2 text-sm text-slate-400">Reach buyers, manage listings and build a creator reputation.</p>
          </div>
          <Link href="/become-a-seller" className="rounded-lg bg-violet-600 px-5 py-3 text-center text-sm font-semibold hover:bg-violet-500">Become a seller</Link>
        </div>
      </section>
    </main>
  );
}
