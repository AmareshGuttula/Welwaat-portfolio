"use client";

import { cn } from "@/lib/utils";
import {
    Code2,
    LayoutTemplate,
    LineChart,
    Palette,
    ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
    {
        icon: LayoutTemplate,
        title: "Custom Web Design",
        description:
            "Tailored aesthetics that align perfectly with your brand identity and user needs.",
    },
    {
        icon: Code2,
        title: "Web Development",
        description:
            "Robust, scalable, and high-performance solutions using modern technologies like Next.js.",
    },
    {
        icon: LineChart,
        title: "SEO & Optimization",
        description:
            "Strategies to improve visibility, drive traffic, and convert visitors into customers.",
    },
    {
        icon: Palette,
        title: "Brand Identity",
        description:
            "Cohesive visual language including logos, typography, and color palettes.",
    },
];

export function ServicesSection() {
    return (
        <section id="services" className="relative w-full py-24 lg:py-32 overflow-hidden">
            <div className="container relative px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">
                        Our Services
                    </div>
                    <h2 className="text-3xl tracking-tighter sm:text-5xl">
                        Everything you need to grow online
                    </h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        High-impact digital solutions built for modern business growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-background p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            {/* Shine Effect */}
                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />

                            <div className="relative z-10 flex flex-col gap-4">
                                <div className="inline-flex p-3 rounded-xl bg-background border shadow-sm w-fit text-foreground">
                                    <service.icon className="size-6" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="font-bold text-xl tracking-tight">{service.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>

                            <div className="relative z-10 mt-6 flex items-center text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                                Learn more <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    ))}
                </div>


            </div>
        </section>
    );
}
