"use client";

import { Box, Lock, Search, Settings, Sparkles } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";

export function ServicesSection() {
    return (
        <section id="services" className="py-20 w-full max-w-5xl mx-auto px-4 z-10 relative">
            <div className="mb-12 text-center text-balance flex flex-col items-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                    Services
                </h2>
                <p className="mt-4 text-lg text-muted-foreground w-full max-w-2xl">
                    Comprehensive digital solutions tailored to elevate your brand and drive measurable growth.
                </p>
            </div>
            <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[26rem] xl:grid-rows-2">
                <GridItem
                    area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
                    icon={<Box className="h-4 w-4" />}
                    title="Website Development"
                    description="Build fast, modern, and responsive websites tailored to your business needs."
                />
                <GridItem
                    area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
                    icon={<Settings className="h-4 w-4" />}
                    title="Landing Page Development"
                    description="Create high-converting landing pages designed to generate leads and increase sales."
                />
                <GridItem
                    area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
                    icon={<Lock className="h-4 w-4" />}
                    title="E-commerce Development"
                    description="Develop secure and scalable online stores with smooth checkout and payment integration."
                    alignBottom={true}
                />
                <GridItem
                    area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
                    icon={<Sparkles className="h-4 w-4" />}
                    title="Website Redesign"
                    description="Transform outdated websites into modern, fast, and mobile-friendly experiences."
                />
                <GridItem
                    area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
                    icon={<Search className="h-4 w-4" />}
                    title="SEO Optimization"
                    description="Improve your website visibility on Google with proper structure, speed optimization, and keyword integration."
                />
            </ul>
        </section>
    );
}

interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: React.ReactNode;
    alignBottom?: boolean;
}

const GridItem = ({ area, icon, title, description, alignBottom = false }: GridItemProps) => {
    return (
        <li className={cn("min-h-[10rem] list-none", area)}>
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-2">
                <GlowingEffect
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={96}
                    inactiveZone={0.01}
                    borderWidth={4}
                />
                <div className="relative z-10 flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl border-[0.5px] bg-background p-4 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-5">
                    <div className={cn("relative flex flex-1 flex-col gap-4", alignBottom ? "justify-end" : "justify-start")}>
                        <div className="w-fit rounded-lg border-[0.5px] border-border bg-muted p-2">
                            {icon}
                        </div>
                        <div className="space-y-2">
                            <h3 className="pt-0.5 text-lg leading-[1.2rem] font-semibold font-sans tracking-[-0.04em] md:text-xl md:leading-[1.5rem] text-balance text-foreground">
                                {title}
                            </h3>
                            <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-xs leading-[1rem] md:text-sm md:leading-[1.25rem] text-muted-foreground">
                                {description}
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};
