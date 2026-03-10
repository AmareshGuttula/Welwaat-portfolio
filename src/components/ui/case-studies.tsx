import React from "react";
import Link from "next/link";
import { EvervaultCard, Icon } from "@/components/ui/evervault-card";

export function CaseStudiesSection() {
    return (
        <section id="projects" className="py-20 w-full max-w-5xl mx-auto px-4 z-10 relative">
            <div className="mb-12 text-center text-balance flex flex-col items-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                    Case Studies
                </h2>
                <p className="mt-4 text-lg text-muted-foreground w-full max-w-2xl">
                    See how we&apos;ve helped our clients achieve their goals with our custom solutions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Case Study 1 */}
                <Link href="/case-studies" className="block w-full">
                    <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[30rem] w-full transition-colors cursor-pointer group">
                        <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

                        <EvervaultCard text="FinTech App" />

                        <h2 className="dark:text-white text-black mt-4 text-lg font-semibold group-hover:underline">
                            Next-Gen Banking Platform
                        </h2>
                        <p className="text-sm dark:text-white/70 text-black/70 mt-2 font-light">
                            We built a scalable and secure banking application that handles millions of transactions daily with zero downtime.
                        </p>
                        <p className="text-xs border font-light dark:border-white/[0.2] border-black/[0.2] rounded-full mt-4 text-black dark:text-white px-3 py-1 transition-colors">
                            Read Case Study
                        </p>
                    </div>
                </Link>

                {/* Case Study 2 */}
                <Link href="/case-studies" className="block w-full">
                    <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[30rem] w-full transition-colors cursor-pointer group">
                        <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

                        <EvervaultCard text="E-Commerce" />

                        <h2 className="dark:text-white text-black mt-4 text-lg font-semibold group-hover:underline">
                            Global Retail Storefront
                        </h2>
                        <p className="text-sm dark:text-white/70 text-black/70 mt-2 font-light">
                            A high-converting e-commerce platform optimized for speed and SEO, resulting in a 300% increase in sales.
                        </p>
                        <p className="text-xs border font-light dark:border-white/[0.2] border-black/[0.2] rounded-full mt-4 text-black dark:text-white px-3 py-1 transition-colors">
                            Read Case Study
                        </p>
                    </div>
                </Link>

                {/* Case Study 3 */}
                <Link href="/case-studies" className="block w-full">
                    <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[30rem] w-full transition-colors cursor-pointer group">
                        <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
                        <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

                        <EvervaultCard text="SAAS Tool" />

                        <h2 className="dark:text-white text-black mt-4 text-lg font-semibold group-hover:underline">
                            AI Productivity Suite
                        </h2>
                        <p className="text-sm dark:text-white/70 text-black/70 mt-2 font-light">
                            An advanced AI-powered tool that helps teams automate workflows and increase efficiency by 40%.
                        </p>
                        <p className="text-xs border font-light dark:border-white/[0.2] border-black/[0.2] rounded-full mt-4 text-black dark:text-white px-3 py-1 transition-colors">
                            Read Case Study
                        </p>
                    </div>
                </Link>
            </div>
        </section >
    );
}
