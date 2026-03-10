"use client";
import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface PortfolioItem {
    id: string; // Unique ID for loop rendering
    title: string;
    description: string;
    bullets?: string[];
    imgSrc: string;
    link: string;
    linkText?: string;
}

const projects: PortfolioItem[] = [
    {
        id: "1",
        title: "Ayushmann Podcast Website",
        description: "",
        bullets: [
            "Designed a clean and modern podcast layout.",
            "Built a smooth audio listening experience.",
            "Organized episodes for easy discovery.",
            "Optimized for all devices.",
            "Improved website speed and performance.",
        ],
        imgSrc: "/podcast-hero.png",
        link: "/projects/podcast-hub",
        linkText: "View Project",
    },
    {
        id: "2",
        title: "Elon AI Website",
        description: "",
        bullets: [
            "Designed a modern AI bot creation platform.",
            "Built tools to create and manage AI bots.",
            "Developed a clean and interactive interface.",
            "Optimized for smooth user experience.",
            "Ensured fast and responsive performance.",
        ],
        imgSrc: "/elon-ai-hero.png",
        link: "/projects/grok-ai",
        linkText: "View Project",
    },
    {
        id: "3",
        title: "Alia Skincare Website",
        description: "",
        bullets: [
            "Designed a clean and elegant skincare website.",
            "Showcased serum benefits with a modern layout.",
            "Created smooth product browsing experience.",
            "Optimized for mobile and all devices.",
            "Ensured fast and responsive performance.",
        ],
        imgSrc: "/alia.png",
        link: "/projects/alia-serum",
        linkText: "View Project",
    },
    {
        id: "4",
        title: "FinTech Mobile Wallet",
        description:
            "A secure and intuitive mobile wallet application designed to simplify international money transfers and personal finance tracking.",
        imgSrc:
            "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=2069&auto=format&fit=crop",
        link: "#",
        linkText: "View Project",
    },
    {
        id: "5",
        title: "EcoShop E-Commerce",
        description:
            "A sustainable e-commerce platform featuring eco-friendly products, built with a focus on fast checkout and environmental impact tracking.",
        imgSrc:
            "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        linkText: "Explore Platform",
    },
    {
        id: "6",
        title: "Nexus CRM System",
        description:
            "An enterprise-level customer relationship management tool with advanced analytics, workflow automation, and scalable cloud architecture.",
        imgSrc:
            "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        linkText: "View Project",
    },
];

export function PortfolioSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    // Calculate which 3 projects to show
    const visibleProjects = [
        projects[currentIndex],
        projects[(currentIndex + 1) % projects.length],
        projects[(currentIndex + 2) % projects.length],
    ];

    return (
        <section id="portfolio" className="py-20 w-full max-w-4xl mx-auto px-4 z-10 relative">
            <div className="mb-12 flex flex-col items-center relative w-full">
                <div className="text-center text-balance flex flex-col items-center max-w-2xl w-full mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                        Portfolio
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground w-full max-w-2xl">
                        A selection of recent projects that showcase our capabilities and results.
                    </p>
                </div>
            </div>

            {/* Slider Track Container */}
            <div className="relative">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {visibleProjects.map((project, index) => (
                        <div
                            key={`${project.id}-${index}`} // Ensure unique keys during loop transitions
                            className="group flex flex-col rounded-xl overflow-hidden bg-[#111111] border-[0.5px] border-white/10 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl animate-in fade-in zoom-in-95 duration-500"
                        >
                            {/* Screenshot image (flush to edges on top) */}
                            <div className="overflow-hidden bg-black aspect-[16/10] border-b-[0.5px] border-white/10 relative">
                                <img
                                    src={project.imgSrc}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-105 grayscale group-hover:grayscale-0"
                                    loading="lazy"
                                />
                            </div>

                            {/* Text content */}
                            <div className="flex flex-col flex-1 px-6 pb-7 pt-5 gap-3">
                                <h3 className="text-white text-[1.15rem] font-bold">{project.title}</h3>
                                {project.description && (
                                    <p className="text-white/60 text-[0.95rem] leading-relaxed font-light">
                                        {project.description}
                                    </p>
                                )}
                                {project.bullets && project.bullets.length > 0 && (
                                    <ul className="mt-1 flex flex-col gap-1.5 flex-1">
                                        {project.bullets.map((bullet, i) => (
                                            <li key={i} className="flex items-start gap-2 text-white/60 text-[0.88rem] font-light leading-snug">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                                                {bullet}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <a
                                    href={project.link}
                                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white group/link transition-opacity hover:opacity-80"
                                >
                                    {project.linkText ?? "View Project"}
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Custom Slide Arrows - Small and unattached, placed below */}
            <div className="flex justify-center gap-4 mt-12 w-full">
                <button
                    onClick={prevSlide}
                    className="p-3 rounded-full bg-[#111] border-[0.5px] border-white/10 text-white/70 hover:text-white hover:bg-[#222] transition-colors flex items-center justify-center w-12 h-12"
                    aria-label="Previous projects"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-3 rounded-full bg-[#111] border-[0.5px] border-white/10 text-white/70 hover:text-white hover:bg-[#222] transition-colors flex items-center justify-center w-12 h-12"
                    aria-label="Next projects"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </section >
    );
}
