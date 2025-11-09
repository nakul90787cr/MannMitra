"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";

export default function ResourcesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const resources = [
    { id: 1, title: "Understanding Anxiety", type: "Article", category: "Mental Health", icon: "📄" },
    { id: 2, title: "Breathing Exercises", type: "Video", category: "Wellness", icon: "🎥" },
    { id: 3, title: "Exam Stress Guide", type: "PDF", category: "Academic", icon: "📕" },
    { id: 4, title: "Sleep Hygiene Tips", type: "Article", category: "Wellness", icon: "📄" },
    { id: 5, title: "Building Resilience", type: "Video", category: "Mental Health", icon: "🎥" },
    { id: 6, title: "Mindfulness Meditation", type: "Audio", category: "Wellness", icon: "🎵" },
  ];

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Resources</h1>
          <p className="text-slate-600 mt-2">Access articles, videos, and guides for your wellness journey</p>
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          {["All", "Mental Health", "Wellness", "Academic"].map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{resource.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                      {resource.category}
                    </span>
                    <span className="text-xs text-slate-500">{resource.type}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{resource.title}</h3>
                  <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                    Read more →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

