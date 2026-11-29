"use client";

import { useState, useEffect } from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

export default function ThemeBtn() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDarkTheme = savedTheme === "dark" || (!savedTheme && prefersDark);

        if (isDarkTheme) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }

        const timer = setTimeout(() => {
            setIsDark(isDarkTheme);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        if (!isDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className={`theme-toggle transition-all duration-300 ${isDark
                ? "bg-gray-900 border-2 border-sky-400"
                : "bg-white border-2 border-orange-400"
                }`}
            aria-label="Toggle theme"
        >
            {isDark ? (
                <MdDarkMode className="w-6 h-6 text-sky-400" />
            ) : (
                <MdLightMode className="w-6 h-6 text-orange-500" />
            )}
        </button>
    );
}
