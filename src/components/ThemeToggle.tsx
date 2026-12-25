"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button

            onClick={toggleTheme}
            className="relative w-11 h-11 flex items-center justify-center rounded-full bg-glass-bg border border-glass-border backdrop-blur-sm transition-colors hover:scale-105 active:scale-95 motion-reduce:transform-none hover:bg-primary/20 cursor-pointer"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
            <div className="transition-transform duration-300 motion-reduce:transition-none" style={{transform: `rotate(${theme === "dark" ? 0 : 180}deg)`}}>
                {theme === "dark" ? (
                    <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                    <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                )}
            </div>
        </button>
    );
}
