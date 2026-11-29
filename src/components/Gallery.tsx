"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface GalleryProps {
    images: string[];
    onClose: () => void;
}

export default function Gallery({ images, onClose }: GalleryProps) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    if (!images || images.length === 0) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-100/70 dark:bg-black/70 backdrop-blur-md p-4 sm:p-8 animate-modal-fade">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-8 sm:right-8 z-[110] p-2.5 bg-white/90 dark:bg-gray-900/60 hover:bg-orange-500 dark:hover:bg-sky-400 text-gray-800 dark:text-white hover:text-white dark:hover:text-gray-900 rounded-full border border-gray-200 dark:border-white/10 shadow-lg backdrop-blur-sm transition-all hover:scale-110 active:scale-95"
                aria-label="Close Gallery"
            >
                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="w-full max-w-5xl aspect-video bg-transparent rounded-2xl overflow-hidden relative border-[3px] border-orange-500/40 dark:border-sky-400/40 shadow-2xl shadow-orange-500/5 dark:shadow-black/80 ring-1 ring-black/5 dark:ring-white/5 animate-modal-scale">
                <Swiper
                    modules={[Navigation, Pagination, Keyboard]}
                    navigation={true}
                    pagination={{ clickable: true, dynamicBullets: true }}
                    keyboard={{ enabled: true }}
                    grabCursor={true}
                    className="w-full h-full gallery-swiper"
                >
                    {images.map((imgUrl, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative w-full h-full flex items-center justify-center p-2">
                                <Image
                                    src={imgUrl}
                                    alt={`Gallery image ${index + 1}`}
                                    fill
                                    className="object-contain animate-modal-fade"
                                    sizes="(max-width: 1024px) 100vw, 1024px"
                                    priority={index === 0}
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
