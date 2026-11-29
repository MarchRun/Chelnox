import BaseCard from "./BaseCard";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiJavascript,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiNodedotjs,
} from "react-icons/si";
import type { IconType } from "react-icons";
import skillsData from "@/data/skills.json";

const skillIcons: Record<string, { icon: IconType; label: string }> = {
    SiReact: { icon: SiReact, label: "React" },
    SiNextdotjs: { icon: SiNextdotjs, label: "Next.js" },
    SiTypescript: { icon: SiTypescript, label: "TypeScript" },
    SiJavascript: { icon: SiJavascript, label: "JavaScript" },
    SiHtml5: { icon: SiHtml5, label: "HTML5" },
    SiCss3: { icon: SiCss3, label: "CSS3" },
    SiTailwindcss: { icon: SiTailwindcss, label: "Tailwind" },
    SiNodedotjs: { icon: SiNodedotjs, label: "Node.js" },
};

const MIN_SKILLS_FOR_ANIMATION = 6;

export default function Skills() {
    const skills = (skillsData as string[]).filter((name) => name in skillIcons);
    const shouldAnimate = skills.length >= MIN_SKILLS_FOR_ANIMATION;
    const visibleSkills = shouldAnimate ? [...skills, ...skills] : skills;

    return (
        <BaseCard title="Skills" delayClass="delay-200">
            <div className="overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] -mx-2 px-2">
                <div
                    className={`flex gap-4 py-2 ${shouldAnimate
                        ? "animate-marquee-left"
                        : "justify-start flex-wrap"
                        }`}
                    style={shouldAnimate ? { width: "max-content" } : undefined}
                >
                    {visibleSkills.map((iconName, index) => {
                        const { icon: IconComponent, label } = skillIcons[iconName];

                        return (
                            <div
                                key={`${iconName}-${index}`}
                                className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 p-1 sm:p-2 bg-gray-50 dark:bg-gray-700 rounded-xl hover:scale-110 transition-transform cursor-pointer group flex-shrink-0"
                                title={label}
                            >
                                <IconComponent className="w-7 h-7 text-orange-500 dark:text-sky-400" />
                                <span className="text-[10px] text-gray-600 dark:text-gray-300 text-center mt-1 leading-tight">
                                    {label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </BaseCard>
    );
}
