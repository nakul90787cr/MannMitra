"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/progress", label: "Progress", icon: "📈" },
  { href: "/ai-chat", label: "AI Chat", icon: "💬" },
  { href: "/happify", label: "Happify", icon: "✨", highlight: true },
  { href: "/book-session", label: "Book Session", icon: "📅" },
  { href: "/forum", label: "Forum", icon: "👥" },
  { href: "/resources", label: "Resources", icon: "📚" },
  { href: "/bookmarks", label: "Bookmarks", icon: "🔖" },
  { href: "/notifications", label: "Notifications", icon: "🔔" },
];

const listenerItem = { href: "/listener", label: "Listener", icon: "🤝" };

export default function AuthenticatedHeader() {
  const { data: session } = useSession();
  const [profileMenuOpen, setProfileMenuOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/40 backdrop-blur supports-[backdrop-filter]:bg-white/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold">
          <span className="text-2xl">🪷</span>
          <span>MannMitra</span>
        </Link>
        
        <nav className="hidden gap-4 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 text-sm transition-all duration-300 px-4 py-2 rounded-full ${
                item.highlight
                  ? "bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 hover:from-purple-500/20 hover:via-pink-500/20 hover:to-orange-500/20 text-purple-700 hover:text-purple-900 font-medium border border-purple-300/30 hover:border-purple-400/50 shadow-sm hover:shadow-md backdrop-blur-sm"
                  : "text-slate-700 hover:text-slate-900 hover:bg-white/50"
              }`}
            >
              <span className={item.highlight ? "text-lg" : ""}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Volunteer Listener Button - Separated with premium styling */}
          <Link
            href={listenerItem.href}
            className="hidden lg:flex items-center gap-2 text-sm bg-gradient-to-r from-teal-500/10 to-emerald-500/10 hover:from-teal-500/20 hover:to-emerald-500/20 text-teal-700 hover:text-teal-900 px-4 py-2 rounded-full border border-teal-500/30 hover:border-teal-500/50 transition-all duration-300 shadow-sm hover:shadow-md backdrop-blur-sm"
          >
            <span className="text-lg">{listenerItem.icon}</span>
            <span className="font-medium">{listenerItem.label}</span>
          </Link>
          
          {/* Notifications Icon */}
          <Link
            href="/notifications"
            className="relative p-2 rounded-full hover:bg-white/50 transition-colors"
            aria-label="Notifications"
          >
            <span className="text-xl">🔔</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Link>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 p-2 rounded-full hover:bg-white/50 transition-colors"
              aria-label="Profile menu"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-mint-300 flex items-center justify-center text-white font-semibold">
                {session?.user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            </button>

            {profileMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setProfileMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">
                      {session?.user?.name || "User"}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {session?.user?.email}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <span>👤</span>
                    <span>Profile</span>
                  </Link>
                  <Link
                    href="/notifications"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <span>🔔</span>
                    <span>Notifications</span>
                  </Link>
                  <div className="border-t border-slate-200 my-1" />
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <span>🚪</span>
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/70 shadow-sm"
            aria-label="Menu"
          >
            <span className="block h-0.5 w-5 bg-slate-800"></span>
            <span className="mt-1 block h-0.5 w-5 bg-slate-800"></span>
            <span className="mt-1 block h-0.5 w-5 bg-slate-800"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/30 bg-white/95 backdrop-blur">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-colors ${
                item.highlight
                  ? "bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 text-purple-700 hover:from-purple-500/20 hover:via-pink-500/20 hover:to-orange-500/20 font-medium border border-purple-300/30"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          <Link
            href={listenerItem.href}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
          >
            <span className="text-xl">{listenerItem.icon}</span>
            <span>{listenerItem.label}</span>
          </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

