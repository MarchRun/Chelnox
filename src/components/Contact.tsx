"use client";

import { useInView } from "@/hooks/useInView";

export default function Contact() {
    const { ref: titleRef, isInView: titleInView } = useInView(0.3);
    const { ref: cardRef, isInView: cardInView } = useInView(0.2);

    return (
        <section id="contact" className="relative py-20 scroll-mt-20 overflow-hidden bg-gray-50 dark:bg-gray-900">
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2
                    ref={titleRef as React.RefObject<HTMLHeadingElement>}
                    className={`text-3xl md:text-4xl font-bold text-center text-orange-500 dark:text-sky-400 mb-12 transition-all duration-700 ${titleInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    Contact Me
                </h2>

                <div
                    ref={cardRef as React.RefObject<HTMLDivElement>}
                    className={`max-w-2xl mx-auto transition-all duration-700 delay-100 ${cardInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-orange-200 dark:border-sky-400/30 shadow-lg p-6 text-center">
                        <h3 className="text-2xl font-bold text-orange-500 dark:text-sky-400 mb-4">
                            Get In Touch
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            This is a demo portfolio. The contact form has been disabled.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
