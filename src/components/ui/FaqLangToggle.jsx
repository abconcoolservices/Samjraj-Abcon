"use client";

import { useEffect, useSyncExternalStore } from "react";

// English / Hinglish switch for the FAQs. Both texts are already in the page; this only sets
// <html data-faq-lang>, and CSS shows the matching one (see globals.css).
const KEY = "faq-lang";
const EVENT = "faq-lang-change";

const subscribe = (notify) => {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
};
const read = () => (document.documentElement.dataset.faqLang === "hi" ? "hi" : "en");

function choose(lang) {
  document.documentElement.dataset.faqLang = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // storage can be blocked (private mode): the choice then lasts until reload
  }
  window.dispatchEvent(new Event(EVENT));
}

const options = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hinglish" },
];

export default function FaqLangToggle({ className = "" }) {
  const lang = useSyncExternalStore(subscribe, read, () => "en");

  // bring back the visitor's earlier choice
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "hi") choose("hi");
    } catch {
      // ignore: see above
    }
  }, []);

  return (
    <div className={`flex justify-center ${className}`}>
      <div role="group" aria-label="FAQ language" className="inline-flex gap-1 rounded-full bg-brand-50 p-1 ring-1 ring-brand-100">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => choose(o.value)}
            aria-pressed={lang === o.value}
            className={`rounded-full px-5 py-2 text-sm font-extrabold transition ${
              lang === o.value
                ? "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-soft"
                : "text-ink/75 hover:bg-white hover:text-brand-700"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
