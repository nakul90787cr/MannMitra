"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import { motion, AnimatePresence } from "framer-motion";
import { getStreakData, trackActivity } from "@/components/StreakCounter";

interface Message {
  role: "user" | "ai";
  content: string;
  timestamp?: Date;
  sentiment?: {
    sentiment: string;
    score: number;
    emotions: string[];
  };
}

interface Activity {
  type: string;
  title: string;
  description: string;
}

export default function AIChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = React.useState<Message[]>([
    { 
      role: "ai", 
      content: "Hello! I'm here to support you. How are you feeling today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [isListening, setIsListening] = React.useState(false);
  const [currentSentiment, setCurrentSentiment] = React.useState<any>(null);
  const [suggestedActivity, setSuggestedActivity] = React.useState<Activity | null>(null);
  const [sessionId, setSessionId] = React.useState<string>("");
  const [crisisDetected, setCrisisDetected] = React.useState(false);
  const [streakData, setStreakData] = React.useState(getStreakData());
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const recognitionRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Update streak data in real-time
  React.useEffect(() => {
    const updateStreak = () => {
      setStreakData(getStreakData());
    };
    
    updateStreak();
    const interval = setInterval(updateStreak, 30000); // Update every 30 seconds
    
    const handleActivity = () => updateStreak();
    window.addEventListener("mm_activity", handleActivity);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener("mm_activity", handleActivity);
    };
  }, []);

  // Initialize Web Speech API for voice input
  React.useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const messageContent = input.trim(); // Save the message before clearing
    const userMessage: Message = {
      role: "user",
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setCrisisDetected(false);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageContent, // Use saved message content
          sessionId: sessionId || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const aiMessage: Message = {
        role: "ai",
        content: data.response,
        timestamp: new Date(),
        sentiment: data.sentiment,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setCurrentSentiment(data.sentiment);
      setSuggestedActivity(data.activity);
      setSessionId(data.sessionId);
      setCrisisDetected(data.crisisDetected || false);

      // Track activity for streak
      if (typeof window !== "undefined") {
        trackActivity("chat");
        window.dispatchEvent(new CustomEvent("mm_activity", { detail: { type: "chat" } }));
        setStreakData(getStreakData()); // Update streak immediately
      }
    } catch (error: any) {
      console.error("Chat error:", error);
      console.error("Error details:", error.message, error.stack);
      const errorMessage: Message = {
        role: "ai",
        content: "I'm sorry, I'm having trouble right now. Please try again in a moment. If this persists, please check your connection or try refreshing the page.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  const getEmotionColor = (emotion: string) => {
    const colors: Record<string, string> = {
      anxiety: "bg-yellow-100 text-yellow-800",
      sadness: "bg-blue-100 text-blue-800",
      anger: "bg-red-100 text-red-800",
      happiness: "bg-green-100 text-green-800",
      calm: "bg-teal-100 text-teal-800",
      fear: "bg-purple-100 text-purple-800",
    };
    return colors[emotion] || "bg-slate-100 text-slate-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-mint-50 flex flex-col">
      <AuthenticatedHeader />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">AI Chat Companion</h1>
          <p className="text-slate-600 mt-2">Your empathetic AI friend is here to listen</p>
        </div>

        {crisisDetected && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border-2 border-red-300 rounded-xl"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">🆘</span>
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Crisis Support Available</h3>
                <p className="text-sm text-red-700">
                  If you're in immediate danger, please call National Suicide Prevention Helpline: <strong>1800-599-0019</strong> or Emergency: <strong>112</strong>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Streak Display */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl shadow-sm border border-orange-200 p-6 sticky top-6"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-slate-900">🔥 Streak</h3>
                <span className="text-2xl font-bold text-orange-600">{streakData.current}</span>
              </div>
              <p className="text-sm text-slate-600">days in a row</p>
              <div className="mt-3 pt-3 border-t border-orange-200">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Today's activities:</span>
                  <span className="font-medium">{streakData.todayActivities}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-1">
                  <span>Longest streak:</span>
                  <span className="font-medium">{streakData.longest} days</span>
                </div>
              </div>
            </motion.div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Mood Analysis</h3>
              {currentSentiment ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-2">Current Sentiment</p>
                    <div className="flex items-center gap-2">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                        currentSentiment.sentiment === "positive" ? "bg-green-100 text-green-800" :
                        currentSentiment.sentiment === "negative" ? "bg-red-100 text-red-800" :
                        "bg-slate-100 text-slate-800"
                      }`}>
                        {currentSentiment.sentiment}
                      </div>
                      <span className="text-xs text-slate-500">
                        {Math.round(currentSentiment.score * 100)}%
                      </span>
                    </div>
                  </div>
                  
                  {currentSentiment.emotions && currentSentiment.emotions.length > 0 && (
                    <div>
                      <p className="text-sm text-slate-600 mb-2">Detected Emotions</p>
                      <div className="flex flex-wrap gap-2">
                        {currentSentiment.emotions.map((emotion: string, i: number) => (
                          <span
                            key={i}
                            className={`px-2 py-1 rounded text-xs ${getEmotionColor(emotion)}`}
                          >
                            {emotion}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Start chatting to see mood analysis</p>
              )}
            </div>

            {suggestedActivity && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-teal-50 to-mint-50 rounded-xl shadow-sm border border-teal-200 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-2">💡 Suggested Activity</h3>
                <p className="font-medium text-slate-900 mb-1">{suggestedActivity.title}</p>
                <p className="text-sm text-slate-600">{suggestedActivity.description}</p>
              </motion.div>
            )}
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[400px]">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        msg.role === "user"
                          ? "bg-teal-500 text-white"
                          : "bg-slate-100 text-slate-900"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      {msg.timestamp && (
                        <p className={`text-xs mt-2 ${
                          msg.role === "user" ? "text-teal-100" : "text-slate-500"
                        }`}>
                          {msg.timestamp.toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-slate-100 rounded-lg p-4">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Type your message or use voice..."
                  disabled={isLoading}
                  className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
                />
                <button
                  onClick={isListening ? stopListening : startListening}
                  disabled={!recognitionRef.current || isLoading}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${
                    isListening
                      ? "bg-red-500 text-white animate-pulse"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                  title={isListening ? "Stop listening" : "Start voice input"}
                >
                  {isListening ? "🛑" : "🎤"}
                </button>
              </div>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isLoading ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
