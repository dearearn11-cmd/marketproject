"use client";

import { useMemo, useState } from "react";

type Category = "Plugins" | "Configs" | "Websites" | "Scripts" | "Graphics";

type Resource = {
  id: number;
  title: string;
  author: string;
  rating: number;
  downloads: string;
  price: number | null;
  category: Category;
  accent: string;
  isNew?: boolean;
};

const categories = ["All", "Plugins", "Configs", "Websites", "Scripts", "Graphics"] as const;

const resources: Resource[] = [
  { id: 1, title: "Nova Permissions", author: "CipherStudios", rating: 4.9, downloads: "28.4K", price: 12.99, category: "Plugins", accent: "from-violet-600 to-fuchsia-500", isNew: true },
  { id: 2, title: "Prism Lobby Config", author: "Northstar", rating: 4.8, downloads: "16.2K", price: 8.49, category: "Configs", accent: "from-cyan-500 to-blue-700" },
  { id: 3, title: "Astra Storefront", author: "PixelFoundry", rating: 5.0, downloads: "9.8K", price: 49, category: "Websites", accent: "from-orange-500 to-pink-600", isNew: true },
  { id: 4, title: "Queue Optimizer", author: "Bytecraft", rating: 4.7, downloads: "21.1K", price: null, category: "Scripts", accent: "from-emerald-400 to-teal-700" },
  { id: 5, title: "Midnight Rank UI", author: "Kinetic", rating: 4.9, downloads: "12.7K", price: 19.99, category: "Graphics", accent: "from-indigo-500 to-purple-800" },
  { id: 6, title: "Vault Essentials", author: "CoreForge", rating: 4.6, downloads: "34.5K", price: null, category: "Plugins", accent: "from-sky-400 to-indigo-700" },
  { id: 7, title: "Survival Server Kit", author: "Wildframe", rating: 4.8, downloads: "18.9K", price: 14.99, category: "Configs", accent: "from-lime-400 to-green-700", isNew: true },
  { id: 8, title: "Discord Sync Module", author: "RelayLabs", rating: 4.7, downloads: "7.3K", price: 6.99, category: "Scripts", accent: "from-blue-400 to-violet-700" },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="m21 21-4.35-4.35m2.35-5.15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState("Popular");

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesCategory = activeCategory === "All" || resource.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        resource.title.toLowerCase().includes(normalizedQuery) ||
        resource.author.toLowerCase().includes(normalizedQuery) ||
        resource.category.toLowerCase().includes(normalizedQuery);
      const matchesQuickFilter =
        quickFilter === "Popular" ||
        (quickFilter === "Free" && resource.price === null) ||
        (quickFilter === "New" && resource.isNew);
      return matchesCategory && matchesQuery && matchesQuickFilter;
    });
  }, [activeCategory, query, quickFilter]);

  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#090a0f]/95 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-600 text-sm shadow-[0_0_24px_rgba(124,58,237,.35)">V</span>
            <span>Vertex Market</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            <a className="transition hover:text-white" href="#resources">Resources</a>
            <a className="transition hover:text-white" href="#categories">Categories</a>
            <a className="transition hover:text-white" href="#pricing">Pricing</a>
          </div>
          <button className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium transition hover:bg-white/[0.11]" type="button">
            Sign In / Sign Up
          </button>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="absolute left-1/2 top-0 h-72 w-[800px] -translate-x-1/2 rounded-full bg-violet-700/10 blur-[100px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:py-20 lg:px-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-400">Discover your next build</p>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              Premium resources for modern creators.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Explore trusted plugins, configs, scripts, websites and graphics from independent creators.
            </p>
            <div className="mx-auto mt-8 flex max-w-2xl items-center rounded-xl border border-white/10 bg-white/[0.055] p-1.5 shadow-2xl shadow-black/40">
              <span className="pl-3 text-slate-500"><SearchIcon /></span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-12 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-slate-500"
                placeholder="Search resources, authors or categories..."
                aria-label="Search resources"
              />
              <button type="button" className="h-10 rounded-lg bg-violet-600 px-5 text-sm font-semibold transition hover:bg-violet-500">Search</button>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Popular", "New", "Free"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuickFilter(tag)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition ${quickFilter === tag ? "border-violet-500/60 bg-violet-500/15 text-violet-300" : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <div id="categories" className="flex flex-col gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Marketplace</p>
              <h2 className="mt-2 text-2xl font-bold">Explore resources</h2>
            </div>
            <div className="flex max-w-full gap-1 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm transition ${activeCategory === category ? "bg-violet-600 text-white" : "text-slate-400 hover:bg-white/[0.06] hover:text-white"}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredResources.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredResources.map((resource) => (
                <article key={resource.id} className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#11121a] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20">
                  <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${resource.accent}`}>
                    <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:24px_24px]" />
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="h-16 w-16 rotate-12 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-sm transition duration-300 group-hover:rotate-6 group-hover:scale-110" />
                    </div>
                    {resource.isNew && <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">New</span>}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="truncate font-semibold">{resource.title}</h3>
                      <span className="shrink-0 rounded-md bg-violet-500/10 px-2 py-1 text-[10px] font-medium text-violet-300">{resource.category}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">by <span className="text-slate-400">{resource.author}</span></p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="text-amber-400">★ <span className="text-slate-300">{resource.rating}</span></span>
                        <span>{resource.downloads} dl</span>
                      </div>
                      <span className={`text-sm font-bold ${resource.price === null ? "text-emerald-400" : "text-white"}`}>
                        {resource.price === null ? "Free" : `$${resource.price.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-dashed border-white/10 py-20 text-center text-sm text-slate-500">
              No resources match these filters.
            </div>
          )}
        </section>
      </main>

      <footer id="pricing" className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© 2026 Vertex Market</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
