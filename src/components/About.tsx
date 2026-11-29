"use client";

import { useInView } from "@/hooks/useInView";
import Bio from "./Bio";
import Experience from "./Experience";
import Skills from "./Skills";

import educationData from "@/data/education.json";
import organizationData from "@/data/organization.json";
import workData from "@/data/work.json";

const educationItems = educationData.map((item) => ({
    title: item.title,
    subtitle: item.subtitle,
    period: item.year,
}));

const orgItems = organizationData.map((item) => ({
    title: item.title,
    subtitle: item.organization,
    period: item.period,
}));

const workItems = workData.map((item) => ({
    title: item.title,
    subtitle: item.company,
    period: item.period,
}));

export default function About() {
    const { ref: titleRef, isInView: titleInView } = useInView(0.3);
    const { ref: profileRef, isInView: profileInView } = useInView(0.2);

    return (
        <section id="about" className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2
                    ref={titleRef as React.RefObject<HTMLHeadingElement>}
                    className={`text-3xl md:text-4xl font-bold text-center text-orange-500 dark:text-sky-400 mb-12 transition-all duration-700 ${titleInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    About Me
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                    <div className="flex flex-col h-full justify-between gap-6">
                        <div
                            ref={profileRef as React.RefObject<HTMLDivElement>}
                            className={`flex justify-center transition-all duration-700 ${profileInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                }`}
                        >
                            <div
                                aria-label="Profile placeholder"
                                className="w-48 h-56 sm:w-64 sm:h-72 lg:w-72 lg:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-orange-400 dark:border-sky-400 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-sky-900 dark:to-slate-800 flex items-center justify-center"
                            >
                                <span className="text-6xl font-black text-orange-500 dark:text-sky-400">
                                    JD
                                </span>
                            </div>
                        </div>

                        <Bio />
                        <Skills />
                    </div>

                    <div className="flex flex-col h-full justify-between gap-6">
                        <Experience title="Education" items={educationItems} />
                        <Experience title="Organization" items={orgItems} delayClass="delay-200" />
                        <Experience title="Work" items={workItems} delayClass="delay-100" />
                    </div>
                </div>
            </div>
        </section>
    );
}
