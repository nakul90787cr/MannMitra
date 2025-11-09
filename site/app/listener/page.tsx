"use client";

import React, { useState } from "react";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";

const listeners = [
  {
    id: 1,
    name: "Nakul Dadhich",
    initials: "ND",
    role: "Senior Listener",
    bio: "Passionate about helping builders find their voice. Available for deep conversations.",
    phone: "+916367881255",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    id: 2,
    name: "Priya Sharma",
    initials: "PS",
    role: "Community Listener",
    bio: "Empathetic listener specializing in work-life balance and creative burnout.",
    phone: "+919876543210",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    id: 3,
    name: "Arjun Kumar",
    initials: "AK",
    role: "Tech Listener",
    bio: "Former developer turned listener. Understanding the unique challenges of tech professionals.",
    phone: "+918765432109",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 4,
    name: "Meera Reddy",
    initials: "MR",
    role: "Wellness Listener",
    bio: "Focused on mental wellness and mindfulness. Here to support your journey.",
    phone: "+917654321098",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 5,
    name: "Rohan Verma",
    initials: "RV",
    role: "Career Listener",
    bio: "Guiding professionals through career transitions and growth challenges.",
    phone: "+916543210987",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: 6,
    name: "Sneha Kapoor",
    initials: "SK",
    role: "Creative Listener",
    bio: "Supporting artists and creators through blocks and breakthroughs.",
    phone: "+919432108765",
    gradient: "from-violet-500 to-purple-600",
  },
];

export default function ListenerPage() {
  const [toast, setToast] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast(true);
      setTimeout(() => setToast(false), 3000);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <AuthenticatedHeader />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-purple-500/5 to-pink-500/5 animate-gradient"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Connect With Our Listeners
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We're here to hear you out. Reach out anytime.
          </p>
        </div>

        {/* Listeners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listeners.map((listener, index) => (
            <div
              key={listener.id}
              className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-teal-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-2"
              style={{
                animation: `fadeUp 0.6s ease forwards ${index * 0.1}s`,
                opacity: 0,
              }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-teal-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500 pointer-events-none"></div>

              {/* Avatar */}
              <div className="relative mb-6 flex justify-center">
                <div className="relative">
                  <div
                    className={`w-28 h-28 rounded-full bg-gradient-to-br ${listener.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                  >
                    <span className="text-4xl font-bold text-white">
                      {listener.initials}
                    </span>
                  </div>
                  {/* Status Indicator */}
                  <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 border-4 border-slate-900 rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* Info */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {listener.name}
                </h3>
                <p className="text-sm text-teal-400 uppercase tracking-wider font-semibold mb-3">
                  {listener.role}
                </p>
                <p className="text-slate-300 text-sm leading-relaxed min-h-[48px]">
                  {listener.bio}
                </p>
              </div>

              {/* Contact Buttons */}
              <div className="space-y-3">
                <a
                  href={`tel:${listener.phone}`}
                  className="flex items-center justify-center gap-3 w-full py-3 px-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/50 hover:-translate-y-0.5"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  {listener.phone}
                </a>
                <button
                  onClick={() => copyToClipboard(listener.phone)}
                  className="flex items-center justify-center gap-3 w-full py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 hover:border-teal-500/50 transition-all duration-300"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                  Copy Number
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Toast Notification */}
      <div
        className={`fixed bottom-8 right-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 font-semibold transition-all duration-500 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0"
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Number copied to clipboard!
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
      `}</style>
    </div>
  );
}
