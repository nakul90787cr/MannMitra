"use client";
import React from "react";

export default function OfflineIndicator() {
  const [online, setOnline] = React.useState(true);
  React.useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  if (online) return null;
  return (
    <div className="w-full bg-yellow-100/80 text-yellow-900">
      <div className="mx-auto max-w-7xl px-4 py-2 text-xs">
        Offline mode: Journals, Breathing, CBT, Stories available. Changes sync when online.
      </div>
    </div>
  );
}
