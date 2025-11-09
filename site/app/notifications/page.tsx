"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";

export default function NotificationsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const notifications = [
    { id: 1, title: "New message from AI Chat", message: "Your AI companion has a new insight for you", time: "5 min ago", read: false },
    { id: 2, title: "Session Reminder", message: "Your counseling session is scheduled for tomorrow at 2 PM", time: "1 hour ago", read: false },
    { id: 3, title: "New Forum Reply", message: "Someone replied to your post in the forum", time: "2 hours ago", read: true },
    { id: 4, title: "Weekly Progress Report", message: "Your weekly wellness report is ready", time: "1 day ago", read: true },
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
            <p className="text-slate-600 mt-2">Stay updated with your wellness journey</p>
          </div>
          <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
            Mark all as read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl shadow-sm p-6 border ${
                notification.read ? "border-slate-200" : "border-teal-300 bg-teal-50/50"
              } hover:shadow-md transition-shadow cursor-pointer`}
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl">🔔</div>
                <div className="flex-1">
                  <h3 className={`font-semibold mb-1 ${notification.read ? "text-slate-900" : "text-slate-900"}`}>
                    {notification.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-slate-500">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

