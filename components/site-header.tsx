"use client";

import { Bell, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { platforms } from "@/lib/platforms";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0b0c12]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-600 text-sm font-black shadow-[0_0_24px_rgba(124,58,237,.35)]">V</span>
          <span className="font-bold tracking-tight">Vertex<span className="text-violet-400"> Market</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <div className="relative">
            <button type="button" onClick={() => setPlatformOpen(!platformOpen)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">
              Resources <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {platformOpen && (
              <div className="absolute left-0 top-12 w-[560px] grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#14151d] p-3 shadow-2xl grid">
                {platforms.map((platform) => (
                  <Link key={platform.slug} href={`/games/${platform.slug}`} onClick={() => setPlatformOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: platform.accent }} />
                    {platform.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {["Services", "Creators", "Community"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`} className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">{item}</Link>
          ))}
          <Link href="/become-a-seller" className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">Become a Seller</Link>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/resources" aria-label="Search" className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"><Search className="h-4 w-4" /></Link>
          <button type="button" aria-label="Notifications" className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"><Bell className="h-4 w-4" /></button>
          <Link href="/signin" className="ml-1 hidden rounded-lg border border-white/10 px-3.5 py-2 text-sm text-slate-200 hover:bg-white/[0.06] sm:block">Sign In</Link>
          <Link href="/register" className="hidden rounded-lg bg-violet-600 px-3.5 py-2 text-sm font-semibold hover:bg-violet-500 sm:block">Register</Link>
          <button type="button" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)} className="ml-1 grid h-9 w-9 place-items-center rounded-lg text-slate-300 lg:hidden">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="border-t border-white/[0.07] bg-[#0b0c12] px-5 py-4 lg:hidden">
          <Link href="/resources" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:bg-white/[0.06]">Resources</Link>
          {["Services", "Creators", "Community", "Become a Seller"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:bg-white/[0.06]">{item}</Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {platforms.map((platform) => <Link key={platform.slug} href={`/games/${platform.slug}`} onClick={() => setMobileOpen(false)} className="rounded-lg border border-white/[0.08] px-3 py-2 text-xs text-slate-300">{platform.name}</Link>)}
          </div>
        </nav>
      )}
    </header>
  );
}
