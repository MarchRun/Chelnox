"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import ProjectCard from "./ProjectCard";
import projectsData from "@/data/projects.json";
import { useInView } from "@/hooks/useInView";
import Bubbles from "./Bubbles";
import Gallery from "./Gallery";
import { Project } from "@/types";
import { useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Projects() {
  const { ref: titleRef, isInView: titleInView } = useInView(0.3);
  const { ref: sliderRef, isInView: sliderInView } = useInView(0.2);
  const [selectedGallery, setSelectedGallery] = useState<string[] | null>(null);
  const [flippedProjectIds, setFlippedProjectIds] = useState<number[]>([]);

  const toggleFlip = (projectId: number) => {
    setFlippedProjectIds((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  const slides = (projectsData as Project[]).length < 6
    ? [...projectsData, ...projectsData] as Project[]
    : projectsData as Project[];

  const syncPagination = (swiper: { realIndex: number; pagination?: { bullets: HTMLElement[] } }) => {
    const totalProjects = projectsData.length;
    if (totalProjects > 0 && swiper.pagination && swiper.pagination.bullets) {
      const activeDot = swiper.realIndex % totalProjects;
      const bullets = swiper.pagination.bullets;
      if (bullets.length > 0) {
        bullets.forEach((bullet: HTMLElement, index: number) => {
          if (index >= totalProjects) {
            bullet.style.display = "none";
          }
          bullet.classList.remove("swiper-pagination-bullet-active");
        });
        if (bullets[activeDot]) {
          bullets[activeDot].classList.add("swiper-pagination-bullet-active");
        }
      }
    }
  };

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800" />
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(251, 146, 60, 0.3) 0%, transparent 50%),
                                         radial-gradient(circle at 75% 75%, rgba(249, 115, 22, 0.2) 0%, transparent 50%),
                                         radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.15) 0%, transparent 70%)`,
          }}
        />
        <div className="absolute inset-0 dark:opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.2) 0%, transparent 40%),
                                         radial-gradient(circle at 80% 20%, rgba(14, 165, 233, 0.15) 0%, transparent 40%)`,
          }}
        />
      </div>

      <Bubbles />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          ref={titleRef as React.RefObject<HTMLHeadingElement>}
          className={`text-3xl md:text-4xl font-bold text-center text-orange-500 dark:text-sky-400 mb-12 transition-all duration-700 ${titleInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          My Projects
        </h2>

        <div
          ref={sliderRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 delay-100 ${sliderInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          <Swiper
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            spaceBetween={20}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            loop={true}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            onInit={syncPagination}
            onSlideChange={syncPagination}
            modules={[Navigation, Pagination, Autoplay]}
            className="projects-swiper !pb-14"
          >
            {slides.map((project, index) => (
              <SwiperSlide key={`${project.id}-${index}`} className="py-4">
                <div className="flex justify-center">
                  <ProjectCard
                    project={project} 
                    onOpenGallery={setSelectedGallery}
                    isFlipped={flippedProjectIds.includes(project.id)}
                    onFlip={() => toggleFlip(project.id)}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {selectedGallery && (
        <Gallery
          images={selectedGallery}
          onClose={() => setSelectedGallery(null)}
        />
      )}
    </section>
  );
}
