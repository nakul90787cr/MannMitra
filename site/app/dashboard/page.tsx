"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import StreakAnalytics from "@/components/StreakAnalytics";
import MoodAnalytics from "@/components/MoodAnalytics";
import RealStatsCards from "./RealStatsCards";
import RealRecentActivity from "./RealRecentActivity";
import RealInsights from "./RealInsights";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Charts state/hooks must be called unconditionally (before any returns)
  const [moodTrendData, setMoodTrendData] = React.useState<any>(null);
  const [activityData, setActivityData] = React.useState<any>(null);
  const [engagementData, setEngagementData] = React.useState<any>(null);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Initialize and update charts on activity changes
  React.useEffect(() => {
    const updateCharts = () => {
      setMoodTrendData(getRealMoodTrendData());
      setActivityData(getRealActivityData());
      setEngagementData(getRealEngagementData());
    };

    updateCharts();
    window.addEventListener('mm_activity', updateCharts);
    return () => window.removeEventListener('mm_activity', updateCharts);
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  // Real mood trend data - loads from localStorage
  function getRealMoodTrendData() {
    const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
    
    if (moodEntries.length === 0) {
      return {
        labels: ['No Data'],
        datasets: [
          {
            label: "Mood Score",
            data: [0],
            borderColor: "#14b8a6",
            backgroundColor: "rgba(20,184,166,0.1)",
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      };
    }

    // Get last 7 days of data
    const last7Days = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      last7Days.push(date.toISOString().split('T')[0]);
    }

    const labels = last7Days.map(date => {
      const d = new Date(date);
      return d.toLocaleDateString('en-US', { weekday: 'short' });
    });

    const data = last7Days.map(date => {
      const dayEntry = moodEntries.find((entry: any) => {
        const entryDate = new Date(entry.timestamp || entry.date).toISOString().split('T')[0];
        return entryDate === date;
      });
      return dayEntry ? (dayEntry.mood || dayEntry.rating || 5) : null;
    });

    return {
      labels,
      datasets: [
        {
          label: "Mood Score",
          data,
          borderColor: "#14b8a6",
          backgroundColor: "rgba(20,184,166,0.1)",
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    };
  }

  const moodTrendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.8)",
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 2,
        },
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  // Real activity data - loads from localStorage
  function getRealActivityData() {
    const journalEntries = JSON.parse(localStorage.getItem('mm_journal_entries') || '[]');
    const chatHistory = JSON.parse(localStorage.getItem('mm_chat_history') || '[]');
    const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');

    const activityCounts = {
      'Journal': journalEntries.length,
      'AI Chat': chatHistory.length > 0 ? [...new Set(chatHistory.map((msg: any) => new Date(msg.timestamp).toDateString()))].length : 0,
      'Mood Tracking': moodEntries.length,
      'Other': 0
    };

    const labels = Object.keys(activityCounts).filter(key => activityCounts[key as keyof typeof activityCounts] > 0);
    const data = labels.map(label => activityCounts[label as keyof typeof activityCounts]);
    const colors = [
      "rgba(20,184,166,0.8)",
      "rgba(59,130,246,0.8)",
      "rgba(139,92,246,0.8)",
      "rgba(236,72,153,0.8)",
    ];

    return {
      labels: labels.length > 0 ? labels : ['No Activity'],
      datasets: [
        {
          data: data.length > 0 ? data : [1],
          backgroundColor: labels.length > 0 ? colors.slice(0, labels.length) : ["rgba(229,231,235,0.8)"],
          borderColor: labels.length > 0 ? colors.slice(0, labels.length).map(c => c.replace('0.8','1')) : ["#e5e7eb"],
          borderWidth: 2,
        },
      ],
    };
  }

  const activityOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 15,
          font: { size: 12 },
        },
      },
    },
  };

  // Real engagement data - loads from localStorage
  function getRealEngagementData() {
    const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
    const journalEntries = JSON.parse(localStorage.getItem('mm_journal_entries') || '[]');
    const chatHistory = JSON.parse(localStorage.getItem('mm_chat_history') || '[]');

    // Get last 7 days
    const last7Days = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      last7Days.push(date.toISOString().split('T')[0]);
    }

    const labels = last7Days.map(date => {
      const d = new Date(date);
      return d.toLocaleDateString('en-US', { weekday: 'short' });
    });

    const data = last7Days.map(date => {
      const dayMoods = moodEntries.filter((entry: any) => {
        const entryDate = new Date(entry.timestamp || entry.date).toISOString().split('T')[0];
        return entryDate === date;
      }).length;

      const dayJournals = journalEntries.filter((entry: any) => {
        const entryDate = new Date(entry.date || entry.timestamp).toISOString().split('T')[0];
        return entryDate === date;
      }).length;

      const dayChats = chatHistory.filter((msg: any) => {
        const msgDate = new Date(msg.timestamp).toISOString().split('T')[0];
        return msgDate === date;
      }).length > 0 ? 1 : 0;

      return dayMoods + dayJournals + dayChats;
    });

    return {
      labels,
      datasets: [
        {
          label: "Activities",
          data,
          backgroundColor: "rgba(20,184,166,0.6)",
          borderColor: "#14b8a6",
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };
  }

  const engagementOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-2">Welcome back, {session.user?.name || "User"}!</p>
        </div>

        {/* Real Stats Cards - Using actual data from localStorage */}
        <RealStatsCards />

        {/* Analytics Charts Section */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {/* Mood Trend Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-slate-900">Mood Trend</h2>
              <select className="text-sm border border-slate-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
              </select>
            </div>
            <div className="h-64">
              {moodTrendData ? (
                <Line data={moodTrendData} options={moodTrendOptions} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-sm">Loading data...</div>
              )}
            </div>
          </div>

          {/* Activity Distribution */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Activity Distribution</h2>
            <div className="h-64">
              {activityData ? (
                <Doughnut data={activityData} options={activityOptions} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-sm">Loading data...</div>
              )}
            </div>
          </div>
        </div>

        {/* Weekly Engagement and Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {/* Weekly Engagement Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-slate-900">Weekly Engagement</h2>
              <div className="flex gap-2 text-sm">
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-lg">This Week</span>
                <span className="px-3 py-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer">Last Week</span>
              </div>
            </div>
            <div className="h-64">
              {engagementData ? (
                <Bar data={engagementData} options={engagementOptions} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-sm">Loading data...</div>
              )}
            </div>
          </div>

          {/* Real Recent Activity */}
          <RealRecentActivity />
        </div>

        {/* Streak Analytics */}
        <div className="mt-8">
          <StreakAnalytics />
        </div>

        {/* Mood Analytics */}
        <div className="mt-8">
          <MoodAnalytics timeRange="week" />
        </div>

        {/* Quick Actions and Insights */}
        <div className="grid gap-6 md:grid-cols-2 mt-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <a href="/ai-chat" className="p-4 bg-gradient-to-br from-teal-50 to-mint-50 rounded-lg hover:shadow-md transition-shadow text-center">
                <div className="text-2xl mb-2">💬</div>
                <p className="text-sm font-medium text-slate-900">AI Chat</p>
              </a>
              <a href="/happify" className="p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-lg hover:shadow-md transition-shadow text-center border-2 border-purple-200/50">
                <div className="text-2xl mb-2">✨</div>
                <p className="text-sm font-medium text-slate-900">Happify</p>
              </a>
              <a href="/book-session" className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg hover:shadow-md transition-shadow text-center">
                <div className="text-2xl mb-2">📅</div>
                <p className="text-sm font-medium text-slate-900">Book Session</p>
              </a>
              <a href="/journal" className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg hover:shadow-md transition-shadow text-center">
                <div className="text-2xl mb-2">📝</div>
                <p className="text-sm font-medium text-slate-900">Journal</p>
              </a>
              <a href="/progress" className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg hover:shadow-md transition-shadow text-center">
                <div className="text-2xl mb-2">📈</div>
                <p className="text-sm font-medium text-slate-900">Progress</p>
              </a>
            </div>
          </div>

          {/* Real Insights */}
          <RealInsights />
        </div>
      </main>
    </div>
  );
}

