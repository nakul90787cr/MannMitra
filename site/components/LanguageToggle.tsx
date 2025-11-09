"use client";
import React from "react";

const langs = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिन्दी" },
  { code: "ur", label: "اردو" },
  { code: "ks", label: "کٲشُر" },
  { code: "doi", label: "डोगरी" },
];

export default function LanguageToggle() {
  const [lang, setLang] = React.useState<string>("en");
  React.useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("mm_lang") : null;
    if (stored) setLang(stored);
  }, []);
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("mm_lang", lang);
    }
  }, [lang]);

  return (
    <div className="flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm">
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-2.5 py-1 text-xs ${lang === l.code ? "bg-teal-500 text-white" : "text-slate-700"}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
