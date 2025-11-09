"use client";
import React from "react";

export default function SOSButton() {
  const [open, setOpen] = React.useState(false);
  return (
    <div id="sos">
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-rose-500 px-5 py-3 text-white shadow-lg hover:bg-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-200"
      >
        SOS
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="glass max-w-md w-full p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Helplines & Trusted Contacts</h3>
              <button onClick={() => setOpen(false)} className="rounded-full bg-white/70 px-3 py-1 text-sm">Close</button>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li>• Campus Counselor — add your number</li>
              <li>• Trusted Friend — add contact</li>
              <li>• National Helpline — add local numbers</li>
            </ul>
            <div className="mt-4 rounded-lg bg-white/70 p-3 text-sm">
              Grounding: 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
