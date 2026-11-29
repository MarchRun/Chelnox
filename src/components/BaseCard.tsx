"use client";

import { useInView } from "@/hooks/useInView";

interface BaseCardProps {
    title: string;
    children: React.ReactNode;
    delayClass?: string;
    className?: string;
}

export default function BaseCard({ title, children, delayClass = "", className = "p-6" }: BaseCardProps) {
    const { ref, isInView } = useInView(0.2);

    return (
        <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-orange-200 dark:border-sky-400/30 transition-all duration-700 ${delayClass} ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            } ${className}`}
        >
            <h3 className="text-xl font-bold text-orange-500 dark:text-sky-400 mb-4">
                {title}
            </h3>
            {children}
        </div>
    );
}
