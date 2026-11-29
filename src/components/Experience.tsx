import BaseCard from "./BaseCard";

export interface ExperienceItem {
    title: string;
    subtitle: string;
    period: string;
}

interface ExperienceProps {
    title: string;
    delayClass?: string;
    items: ExperienceItem[];
}

export default function Experience({ title, delayClass = "", items }: ExperienceProps) {
    return (
        <BaseCard title={title} delayClass={delayClass}>
            <ul className="space-y-3">
                {items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="w-3 h-3 mt-1.5 rounded-full bg-orange-500 dark:bg-sky-400 flex-shrink-0" />
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {item.subtitle} • {item.period}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </BaseCard>
    );
}
