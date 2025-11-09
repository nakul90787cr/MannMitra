"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import { motion } from "framer-motion";

interface Activity {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "mindfulness" | "gratitude" | "creativity" | "movement" | "connection" | "nature";
  duration: string;
  color: string;
}

const activities: Activity[] = [
  {
    id: "1",
    title: "5-Minute Breathing",
    description: "Calm your mind with guided breathing exercises",
    icon: "🌬️",
    category: "mindfulness",
    duration: "5 min",
    color: "from-blue-400 to-cyan-400",
  },
  {
    id: "2",
    title: "Gratitude Journal",
    description: "Write down three things you're grateful for today",
    icon: "🙏",
    category: "gratitude",
    duration: "3 min",
    color: "from-yellow-400 to-orange-400",
  },
  {
    id: "3",
    title: "Quick Sketch",
    description: "Express yourself through a simple drawing",
    icon: "🎨",
    category: "creativity",
    duration: "10 min",
    color: "from-pink-400 to-rose-400",
  },
  {
    id: "4",
    title: "Stretch Break",
    description: "Gentle movements to refresh your body",
    icon: "🧘",
    category: "movement",
    duration: "5 min",
    color: "from-green-400 to-emerald-400",
  },
  {
    id: "5",
    title: "Kind Message",
    description: "Send a thoughtful message to someone you care about",
    icon: "💌",
    category: "connection",
    duration: "2 min",
    color: "from-purple-400 to-violet-400",
  },
  {
    id: "6",
    title: "Nature Sounds",
    description: "Listen to calming nature sounds and relax",
    icon: "🌿",
    category: "nature",
    duration: "10 min",
    color: "from-teal-400 to-mint-400",
  },
  {
    id: "7",
    title: "Positive Affirmations",
    description: "Repeat empowering affirmations to boost your mood",
    icon: "✨",
    category: "mindfulness",
    duration: "3 min",
    color: "from-indigo-400 to-blue-400",
  },
  {
    id: "8",
    title: "Random Act of Kindness",
    description: "Do something kind for someone today",
    icon: "🤗",
    category: "connection",
    duration: "5 min",
    color: "from-amber-400 to-yellow-400",
  },
  {
    id: "9",
    title: "Merchandise",
    description: "Explore our premium collection of apparel and wellness products",
    icon: "🛍️",
    category: "creativity",
    duration: "Browse",
    color: "from-purple-400 via-pink-400 to-orange-400",
  },
];

const categories = [
  { id: "all", label: "All", icon: "🌟" },
  { id: "mindfulness", label: "Mindfulness", icon: "🧘" },
  { id: "gratitude", label: "Gratitude", icon: "🙏" },
  { id: "creativity", label: "Creativity", icon: "🎨" },
  { id: "movement", label: "Movement", icon: "🏃" },
  { id: "connection", label: "Connection", icon: "💝" },
  { id: "nature", label: "Nature", icon: "🌿" },
];

export default function HappifyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [selectedActivity, setSelectedActivity] = React.useState<Activity | null>(null);
  const [completedActivities, setCompletedActivities] = React.useState<Set<string>>(new Set());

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

  const filteredActivities =
    selectedCategory === "all"
      ? activities
      : activities.filter((activity) => activity.category === selectedCategory);

  const handleActivityClick = (activity: Activity) => {
    if (activity.id === "9") {
      router.push("/merchandise");
    } else {
      setSelectedActivity(activity);
    }
  };

  const handleComplete = (activityId: string) => {
    setCompletedActivities((prev) => new Set([...prev, activityId]));
    setSelectedActivity(null);
    
    // Track activity for streak
    if (typeof window !== "undefined") {
      const event = new CustomEvent("mm_activity", { detail: { type: "happify" } });
      window.dispatchEvent(event);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            Happify ✨
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover joyful activities to boost your mood and bring more happiness into your day
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
                    : "bg-white text-slate-700 hover:bg-slate-50 shadow-sm hover:shadow-md"
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Activities Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`relative group cursor-pointer ${
                completedActivities.has(activity.id) ? "opacity-60" : ""
              }`}
              onClick={() => handleActivityClick(activity)}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-purple-200">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {activity.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{activity.title}</h3>
                <p className="text-slate-600 mb-4">{activity.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500 flex items-center gap-1">
                    <span>⏱️</span>
                    {activity.duration}
                  </span>
                  {completedActivities.has(activity.id) && (
                    <span className="text-green-500 font-semibold">✓ Completed</span>
                  )}
                </div>
                {completedActivities.has(activity.id) && (
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-2xl pointer-events-none" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {completedActivities.size}
              </div>
              <div className="text-slate-600">Activities Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-600 mb-2">
                {activities.length - completedActivities.size}
              </div>
              <div className="text-slate-600">Available Activities</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">
                {Math.round((completedActivities.size / activities.length) * 100)}%
              </div>
              <div className="text-slate-600">Progress</div>
            </div>
          </div>
        </motion.div>

        {/* Activity Modal */}
        {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedActivity.color} flex items-center justify-center text-5xl mb-6 mx-auto`}>
                {selectedActivity.icon}
              </div>
              <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
                {selectedActivity.title}
              </h2>
              <p className="text-center text-slate-600 mb-6">
                {selectedActivity.description}
              </p>
              <div className="text-center text-slate-500 mb-8">
                <span className="flex items-center justify-center gap-2">
                  <span>⏱️</span>
                  Duration: {selectedActivity.duration}
                </span>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="flex-1 px-6 py-3 rounded-lg border-2 border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleComplete(selectedActivity.id)}
                  className={`flex-1 px-6 py-3 rounded-lg bg-gradient-to-r ${selectedActivity.color} text-white font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                >
                  Complete Activity
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}

