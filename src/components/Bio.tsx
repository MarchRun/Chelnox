import BaseCard from "./BaseCard";

export default function Bio() {
    return (
        <BaseCard title="Who Am I?" delayClass="delay-100" className="p-5">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                This is a placeholder biography for a demo portfolio website. Replace this text with your own introduction, background, and interests.
            </p>
        </BaseCard>
    );
}
