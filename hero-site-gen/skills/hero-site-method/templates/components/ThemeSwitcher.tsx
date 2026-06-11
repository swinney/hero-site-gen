"use client";

// DEV-ONLY design selector. Renders over the real site so the person compares looks on their own
// content, then clicks "Choose" to lock one. Remove from / never render in production builds
// (gate on process.env.NODE_ENV !== "production").
import { useEffect, useState } from "react";
import { themeCssVars, type Theme } from "@/lib/theme";
import { themes } from "@/content/theme";

export function ThemeSwitcher() {
  const [i, setI] = useState(0);
  const [saved, setSaved] = useState<string | null>(null);
  const active = themes[i];

  // Apply the active theme's variables live to the document — instant, no rebuild.
  useEffect(() => {
    if (!active) return;
    const vars = themeCssVars(active);
    for (const [k, v] of Object.entries(vars)) {
      document.documentElement.style.setProperty(k, v);
    }
  }, [active]);

  if (process.env.NODE_ENV === "production" || themes.length === 0) return null;

  async function choose() {
    const res = await fetch("/api/choose-theme", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ theme: active }),
    });
    if (!res.ok) {
      // Surface the failure instead of silently appearing to succeed.
      setSaved(`Failed to save (${res.status}). Tell Claude which look you picked: "${active.name}".`);
      return;
    }
    setSaved(`Locked in "${active.name}". You can close this and return to Claude.`);
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-line bg-card/95 px-4 py-3 shadow-lg backdrop-blur">
      <div className="flex items-center gap-3">
        <button onClick={() => setI((i - 1 + themes.length) % themes.length)} aria-label="Previous look">◀</button>
        <div className="min-w-44 text-center">
          <div className="font-mono text-xs uppercase tracking-widest text-muted">
            Look {i + 1} of {themes.length}
          </div>
          <div className="font-semibold text-ink">{active?.name}</div>
        </div>
        <button onClick={() => setI((i + 1) % themes.length)} aria-label="Next look">▶</button>
        <button
          onClick={choose}
          className="ml-2 rounded-md bg-accent px-3 py-1.5 font-medium text-white"
        >
          ✓ Choose this look
        </button>
      </div>
      {saved && <p className="mt-2 text-center text-sm text-ink-soft">{saved}</p>}
    </div>
  );
}
