"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import Link from "next/link";

export default function ForumPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const topics = [
    { id: 1, title: "Dealing with Exam Stress", author: "Anonymous", replies: 24, views: 156, category: "Academic" },
    { id: 2, title: "Feeling Isolated in Hostel", author: "Anonymous", replies: 18, views: 203, category: "Social" },
    { id: 3, title: "Managing Anxiety", author: "Anonymous", replies: 32, views: 289, category: "Mental Health" },
    { id: 4, title: "Sleep Issues", author: "Anonymous", replies: 15, views: 134, category: "Wellness" },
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Community Forum</h1>
            <p className="text-slate-600 mt-2">Connect with peers and share experiences</p>
          </div>
          <button className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
            + New Post
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="divide-y divide-slate-200">
            {topics.map((topic) => (
              <Link
                key={topic.id}
                href={`/forum/${topic.id}`}
                className="block p-6 hover:bg-slate-50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                        {topic.category}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900">{topic.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600">By {topic.author}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-medium text-slate-900">{topic.replies}</p>
                    <p className="text-xs text-slate-500">replies</p>
                    <p className="text-sm font-medium text-slate-900 mt-2">{topic.views}</p>
                    <p className="text-xs text-slate-500">views</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2">Categories</h3>
            <div className="space-y-2">
              {["Academic", "Social", "Mental Health", "Wellness"].map((cat) => (
                <button key={cat} className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

