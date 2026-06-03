"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle dark and light mode"
      data-theme={resolvedTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/60 bg-slate-900/40 text-slate-200 shadow-sm transition hover:border-slate-500 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 [box-shadow:0_10px_30px_rgba(15,23,42,0.7)] data-[theme=light]:bg-slate-100 data-[theme=light]:border-slate-300 data-[theme=light]:text-slate-900"
    >
      <span className="sr-only">Toggle color theme</span>
      {!mounted ? (
        <span className="h-4 w-4 rounded-full bg-slate-500" aria-hidden="true" />
      ) : isDark ? (
        <MoonIcon />
      ) : (
        <SunIcon />
      )}
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 text-amber-300"
    >
      <path
        d="M12 5.25a.75.75 0 0 1-.75-.75V2.75a.75.75 0 1 1 1.5 0V4.5a.75.75 0 0 1-.75.75Zm0 16a.75.75 0 0 1-.75-.75v-1.75a.75.75 0 1 1 1.5 0v1.75a.75.75 0 0 1-.75.75Zm9-8.75a.75.75 0 0 1-.75.75h-1.75a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75Zm-16 0a.75.75 0 0 1-.75.75H2.75a.75.75 0 0 1 0-1.5H4.5a.75.75 0 0 1 .75.75ZM18.01 7.01a.75.75 0 0 1-1.06-1.06l1.24-1.24a.75.75 0 1 1 1.06 1.06l-1.24 1.24Zm-11.2 11.2a.75.75 0 0 1-1.06-1.06l1.24-1.24a.75.75 0 1 1 1.06 1.06l-1.24 1.24Zm11.2 0-1.24-1.24a.75.75 0 0 1 1.06-1.06l1.24 1.24a.75.75 0 0 1-1.06 1.06Zm-11.2-11.2L5.57 5.57a.75.75 0 1 1 1.06-1.06l1.24 1.24A.75.75 0 0 1 7.81 7.01ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 text-slate-100"
    >
      <path
        d="M21.25 13.12A8.25 8.25 0 0 1 11.16 2.76a.75.75 0 0 0-.98-.9A9.75 9.75 0 1 0 21.9 14.82a.75.75 0 0 0-.9-.98 8.2 8.2 0 0 1-.75-.72Z"
        fill="currentColor"
      />
    </svg>
  );
}

