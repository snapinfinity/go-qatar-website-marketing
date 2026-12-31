"use client";

import { useEffect, useState } from "react";
import { APP_STORE_URL, playStoreUrl } from "@/lib/storeLinks";

const PACKAGE = "com.snapinfinity.goqatar";

/** Opens [path] in the app on Android (or Google Play without it), sends iPhones to the
 * App Store, and first posts to [visit] so the app opens the same thing once it's installed. */
export default function OpenApp({ path, visit }: { path: string; visit?: string }) {
  const [os, setOs] = useState<"android" | "ios" | null>(null);
  const play = playStoreUrl(path.startsWith("/invite") ? "invite" : "food");
  const intent =
    `intent://goqatar.app${path}#Intent;scheme=https;package=${PACKAGE};` +
    `S.browser_fallback_url=${encodeURIComponent(play)};end`;

  useEffect(() => {
    const ua = navigator.userAgent;
    const found = /Android/.test(ua) ? "android" : /iPad|iPhone|iPod/.test(ua) ? "ios" : null;
    setOs(found);
    if (visit) fetch(visit, { method: "POST", keepalive: true }).catch(() => {});
    if (!found) return;
    // A moment to see the page, then the app (or the store)
    const t = setTimeout(() => {
      window.location.href = found === "android" ? intent : APP_STORE_URL;
    }, 1200);
    return () => clearTimeout(t);
  }, [visit, intent]);

  const btn = "block w-full text-center rounded-2xl py-3.5 font-bold";
  return (
    <div className="mt-6 space-y-3">
      {os === "android" && (
        <a href={intent} className={`${btn} bg-brand text-white`}>
          Open in Go Qatar
        </a>
      )}
      {os !== "android" && (
        <a href={APP_STORE_URL} className={`${btn} ${os === "ios" ? "bg-brand text-white" : "bg-panel"}`}>
          Get Go Qatar on the App Store
        </a>
      )}
      {os !== "ios" && (
        <a href={play} className={`${btn} bg-panel`}>
          Get Go Qatar on Google Play
        </a>
      )}
      <p className="text-center text-sm text-white/50 pt-2">
        Free. Food, prayer times, news, metro and more for life in Qatar.
      </p>
    </div>
  );
}
