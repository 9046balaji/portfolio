"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: "dark",
    toggleTheme: () => { },
});

export const useTheme = () => useContext(ThemeContext);

function subscribe(listener: () => void) {
    window.addEventListener("portfolio-theme", listener);
    return () => window.removeEventListener("portfolio-theme", listener);
}

function currentTheme(): Theme {
    return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(next);
    try { localStorage.setItem("theme", next); } catch { /* Session-only theme */ }
    window.dispatchEvent(new Event("portfolio-theme"));
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(subscribe, currentTheme, (): Theme => "dark");
    return <ThemeContext.Provider value={{ theme, toggleTheme }}><MotionConfig reducedMotion="user">{children}</MotionConfig></ThemeContext.Provider>;
}
