"use client";

import { createContext, type ReactNode, use, useState } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggle: () => void } | null>(null);

/** Context は Server Component では使えないので、Provider を Client Component にする */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const toggle = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}

export function ThemeToggle() {
  const context = use(ThemeContext);
  return (
    <button
      type="button"
      className="rounded bg-gray-700 px-3 py-1 text-sm text-white"
      onClick={context?.toggle}
    >
      テーマを切り替える
    </button>
  );
}

export function ThemedBox({ children }: { children: ReactNode }) {
  const context = use(ThemeContext);
  const isDark = context?.theme === "dark";
  return (
    <div className={`rounded p-3 text-sm ${isDark ? "bg-gray-800 text-white" : "bg-white"}`}>
      {children}
    </div>
  );
}
