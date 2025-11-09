"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import StreakAnalytics from "@/components/StreakAnalytics";
import MoodAnalytics from "@/components/MoodAnalytics";

export default function ProgressPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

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
          <h1 className="text-3xl font-bold text-slate-900">Your Progress</h1>
          <p className="text-slate-600 mt-2">Track your mental wellness journey</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Streak Analytics */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Streak Analytics</h2>
          <StreakAnalytics />
        </div>

        {/* Mood Analytics */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Mood Analytics</h2>
          <MoodAnalytics timeRange="month" />
        </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Weekly Summary</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Journal Entries</span>
                  <span className="font-medium text-slate-900">5/7</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: "71%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Mood Checks</span>
                  <span className="font-medium text-slate-900">7/7</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">AI Sessions</span>
                  <span className="font-medium text-slate-900">3/5</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["🔥 7 Day Streak", "📝 10 Entries", "💬 First Chat", "📊 Mood Master"].map((achievement, i) => (
              <div key={i} className="p-4 bg-gradient-to-br from-teal-50 to-mint-50 rounded-lg text-center">
                <p className="text-sm font-medium text-slate-900">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

