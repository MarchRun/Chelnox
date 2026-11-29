"use client";

import { useState } from "react";
import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import { Project } from "@/types";

interface ProjectCardProps {
    project: Project;
    onOpenGallery?: (images: string[]) => void;
    isFlipped?: boolean;
    onFlip?: () => void;
}

export default function ProjectCard({ project, onOpenGallery, isFlipped: propIsFlipped, onFlip }: ProjectCardProps) {
    const [localIsFlipped, setLocalIsFlipped] = useState(false);

    const isFlipped = propIsFlipped !== undefined ? propIsFlipped : localIsFlipped;

    const handleFlip = () => {
        if (onFlip) {
            onFlip();
        } else {
            setLocalIsFlipped(!localIsFlipped);
        }
    };

    const hasSource = project.sourceUrl && project.sourceUrl.trim() !== "";
    const hasAccess = project.accessUrl && project.accessUrl.trim() !== "";
    const hasDownload = project.downloadUrl && project.downloadUrl.trim() !== "";

    const renderButtons = () => {
        if (!hasSource && !hasAccess && !hasDownload) {
            return (
                <span className="mx-auto px-5 py-1.5 border-2 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 rounded-full text-sm font-medium cursor-not-allowed">
                    Not Available
                </span>
            );
        }

        return (
            <div className="flex flex-wrap justify-center gap-2 mt-auto">
                {hasSource && (
                    <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 px-3 py-1.5 border-2 border-orange-500 dark:border-sky-400 text-orange-500 dark:text-sky-400 rounded-full text-xs sm:text-sm font-medium hover:bg-orange-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all"
                    >
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                        <span>{project.sourceLabel || "Source"}</span>
                    </a>
                )}
                {hasAccess && (
                    <a
                        href={project.accessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 px-3 py-1.5 border-2 border-orange-500 dark:border-sky-400 text-orange-500 dark:text-sky-400 rounded-full text-xs sm:text-sm font-medium hover:bg-orange-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all"
                    >
                        <FiExternalLink className="text-sm sm:text-base" />
                        <span>{project.accessLabel || "Access"}</span>
                    </a>
                )}
                {hasDownload && (
                    <a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 px-3 py-1.5 border-2 border-orange-500 dark:border-sky-400 text-orange-500 dark:text-sky-400 rounded-full text-xs sm:text-sm font-medium hover:bg-orange-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all"
                    >
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>{project.downloadLabel || "Download"}</span>
                    </a>
                )}
            </div>
        );
    };

    return (
        <div
            className={`flip-card w-full max-w-sm h-[480px] cursor-pointer ${isFlipped ? "flipped" : ""}`}
            onClick={handleFlip}
        >
            <div className="flip-card-inner">
                <div className="flip-card-front bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl flex flex-col border-[3px] border-orange-400 dark:border-sky-400/70 rounded-2xl overflow-hidden">
                    <div className="relative w-full h-56 bg-gray-100 dark:bg-gray-700 shrink-0 group">
                        {project.image ? (
                            <>
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 384px"
                                />
                                {project.gallery && project.gallery.length > 0 && (
                                    <div
                                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (onOpenGallery) onOpenGallery(project.gallery!);
                                        }}
                                        title="View Gallery"
                                    >
                                        <div className="flex flex-col items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            <div className="bg-orange-500 dark:bg-sky-400 text-white p-3 rounded-full mb-2 shadow-lg">
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                </svg>
                                            </div>
                                            <span className="text-white font-semibold text-sm drop-shadow-md">View Gallery</span>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        )}
                    </div>

                    <div className="p-5 flex flex-col flex-grow relative">
                        <div className="absolute top-3 right-3 text-gray-400 dark:text-gray-500 flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity text-[10px] uppercase font-bold tracking-wider">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Tap to Flip
                        </div>

                        <h3 className="text-lg font-bold text-orange-500 dark:text-sky-400 text-center mb-2">
                            {project.title}
                        </h3>

                        <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-3 flex-grow line-clamp-3">
                            {project.shortDescription}
                        </p>

                        <div className="flex flex-wrap justify-center gap-2 mb-4 mt-auto">
                            {project.techStack.slice(0, 5).map((tech: string, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full border border-gray-200 dark:border-gray-600"
                                >
                                    {tech}
                                </span>
                            ))}
                            {project.techStack.length > 5 && (
                                <span
                                    className="px-3 py-1 bg-orange-100 dark:bg-sky-900/40 text-orange-600 dark:text-sky-300 text-xs font-semibold rounded-full border border-orange-300 dark:border-sky-500/50"
                                >
                                    +{project.techStack.length - 5}
                                </span>
                            )}
                        </div>

                        {renderButtons()}
                    </div>
                </div>

                <div className="flip-card-back bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl p-4 flex flex-col border-[3px] border-orange-400 dark:border-sky-400/70 rounded-2xl">
                    <h3 className="text-lg font-bold text-orange-500 dark:text-sky-400 text-center mb-2">
                        {project.title}
                    </h3>
                    <div className="w-full h-0.5 bg-orange-200 dark:bg-sky-400/30 mb-3" />

                    <div className="space-y-2 text-sm flex-grow overflow-y-auto">
                        <div>
                            <span className="font-bold text-orange-500 dark:text-sky-400">Role: </span>
                            <span className="text-gray-600 dark:text-gray-300">
                                {project.role}
                            </span>
                        </div>
                        <div>
                            <span className="font-bold text-orange-500 dark:text-sky-400">Responsibilities: </span>
                            <span className="text-gray-600 dark:text-gray-300">
                                {project.responsibilities}
                            </span>
                        </div>
                        <div>
                            <span className="font-bold text-orange-500 dark:text-sky-400">Timeline: </span>
                            <span className="text-gray-600 dark:text-gray-300">
                                {project.timeline}
                            </span>
                        </div>
                        <div>
                            <span className="font-bold text-orange-500 dark:text-sky-400">Contributor: </span>
                            <span className="text-gray-600 dark:text-gray-300">
                                {project.contributor}
                            </span>
                        </div>
                    </div>

                    <div className="max-h-20 overflow-y-auto my-4">
                        <div className="flex flex-wrap justify-center gap-2">
                            {project.techStack.map((tech: string, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full border border-gray-200 dark:border-gray-600"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {renderButtons()}
                </div>
            </div>
        </div>
    );
}
