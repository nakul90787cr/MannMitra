"use client";

import React from "react";
import Link from "next/link";
import LanguageToggle from "./LanguageToggle";

const nav = [
  { href: "/about", label: "About" },
  { href: "/offerings", label: "Offerings" },
  { href: "/meditations", label: "Meditations" },
  { href: "/mood-tracker", label: "Mood Tracker" },
  { href: "/journal", label: "Journal" },
  { href: "/community", label: "Community" },
  { href: "/workshops", label: "Workshops" },
  { href: "/rewards", label: "Rewards" },
];

export default function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-white/40 backdrop-blur supports-[backdrop-filter]:bg-white/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="text-2xl">🪷</span>
          <span>MannMitra</span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-slate-700 hover:text-slate-900">
              {n.label}
            </Link>
          ))}
          <a href="#sos" className="text-sm text-rose-700 hover:text-rose-900">SOS</a>
        </nav>
        <div className="flex items-center gap-3">
          {/* Volunteer Listener Button */}
          <Link 
            href="/volunteer" 
            className="hidden md:flex items-center gap-2 text-sm bg-teal-500/10 hover:bg-teal-500/20 text-teal-700 hover:text-teal-900 px-4 py-2 rounded-full border border-teal-500/30 hover:border-teal-500/50 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <span className="text-lg">🤝</span>
            <span className="font-medium">Volunteer</span>
          </Link>
          <LanguageToggle />
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="md:hidden rounded-full bg-white/70 p-2 shadow-sm">
            <span className="block h-0.5 w-5 bg-slate-800"></span>
            <span className="mt-1 block h-0.5 w-5 bg-slate-800"></span>
            <span className="mt-1 block h-0.5 w-5 bg-slate-800"></span>
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)}>
          <div className="nav-overlay" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <span className="text-2xl">🪷</span>
                <span>MannMitra</span>
              </div>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-full bg-white/70 px-3 py-1 text-sm">Close</button>
            </div>
            <div className="mt-6 flex flex-col gap-3 text-lg">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="hover:underline">
                  {n.label}
                </Link>
              ))}
              <Link href="/volunteer" onClick={() => setOpen(false)} className="flex items-center gap-2 text-teal-700 hover:underline">
                <span>🤝</span>
                <span>Volunteer as Listener</span>
              </Link>
              <a href="#sos" onClick={() => setOpen(false)} className="text-rose-700 hover:underline">SOS</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
