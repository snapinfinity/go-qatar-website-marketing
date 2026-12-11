"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

type Kind = "success" | "error" | "warning";
type Item = { id: number; kind: Kind; message: string };

// Module-level channel so any client component can call toast.*() without a provider.
let listener: ((t: Item) => void) | null = null;
let nextId = 0;
const push = (kind: Kind) => (message: string) => listener?.({ id: ++nextId, kind, message });

export const toast = { success: push("success"), error: push("error"), warning: push("warning") };

const STYLE: Record<Kind, { ring: string; icon: string; path: string }> = {
  success: {
    ring: "border-emerald-500/30",
    icon: "text-emerald-400 bg-emerald-500/15",
    path: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  },
  error: {
    ring: "border-red-500/35",
    icon: "text-red-400 bg-red-500/15",
    path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z",
  },
  warning: {
    ring: "border-amber-500/35",
    icon: "text-amber-400 bg-amber-500/15",
    path: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  },
};

export default function Toaster() {
  const [items, setItems] = useState<Item[]>([]);
  const dismiss = (id: number) => setItems((xs) => xs.filter((x) => x.id !== id));

  useEffect(() => {
    listener = (t) => {
      setItems([t]); // newest replaces the rest, so a stale error never sits above a success
      setTimeout(() => dismiss(t.id), t.kind === "success" ? 5000 : 7000);
    };
    return () => {
      listener = null;
    };
  }, []);

  return (
    <div className="fixed z-[100] bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[380px] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence initial={false}>
        {items.map((t) => (
          <m.div
            key={t.id}
            role={t.kind === "success" ? "status" : "alert"}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl bg-panel/95 backdrop-blur border ${STYLE[t.kind].ring} p-4 shadow-2xl shadow-black/50`}
          >
            <span className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${STYLE[t.kind].icon}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={STYLE[t.kind].path} />
              </svg>
            </span>
            <p className="flex-1 text-white/85 text-sm leading-relaxed pt-1">{t.message}</p>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss"
              className="text-white/40 hover:text-white p-1 -m-1 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-light"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
