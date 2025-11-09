"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";

export default function BookmarksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const bookmarks = [
    { id: 1, title: "Understanding Anxiety", type: "Article", date: "2 days ago" },
    { id: 2, title: "Breathing Exercises", type: "Video", date: "1 week ago" },
    { id: 3, title: "Exam Stress Guide", type: "PDF", date: "3 days ago" },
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
          <h1 className="text-3xl font-bold text-slate-900">Bookmarks</h1>
          <p className="text-slate-600 mt-2">Your saved resources and content</p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 border border-slate-200 text-center">
            <div className="text-6xl mb-4">🔖</div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">No bookmarks yet</h2>
            <p className="text-slate-600 mb-6">Start saving resources you find helpful</p>
            <a href="/resources" className="inline-block px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
              Browse Resources
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((bookmark) => (
              <div
                key={bookmark.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">🔖</span>
                      <h3 className="text-lg font-semibold text-slate-900">{bookmark.title}</h3>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {bookmark.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">Saved {bookmark.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors">
                      View
                    </button>
                    <button className="px-4 py-2 text-red-600 hover:text-red-700 transition-colors">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

