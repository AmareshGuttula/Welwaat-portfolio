"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RocketIcon, ArrowRightIcon, PhoneCallIcon } from "lucide-react";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { BlurWord } from "@/components/ui/blur-text";
import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
    return (
        <section className="mx-auto w-full max-w-5xl">
            {/* Top Shades */}
            <div
                aria-hidden="true"
                className="absolute inset-0 isolate hidden overflow-hidden contain-strict lg:block"
            >
                <div className="absolute inset-0 -top-14 isolate -z-10 bg-[radial-gradient(35%_80%_at_49%_0%,--theme(--color-foreground/.08),transparent)] contain-strict" />
            </div>

            {/* X Bold Faded Borders */}
            <div
                aria-hidden="true"
                className="absolute inset-0 mx-auto hidden min-h-screen w-full max-w-5xl lg:block"
            >
                <div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 left-0 z-10 h-full w-px bg-foreground/15" />
                <div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 right-0 z-10 h-full w-px bg-foreground/15" />
            </div>

            {/* main content */}

            <div className="relative flex flex-col items-center justify-center gap-5 pt-32 pb-30">
                {/* X Content Faded Borders */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-1 size-full overflow-hidden"
                >
                    <div className="absolute inset-y-0 left-4 w-px bg-linear-to-b from-transparent via-border to-border md:left-8" />
                    <div className="absolute inset-y-0 right-4 w-px bg-linear-to-b from-transparent via-border to-border md:right-8" />
                    <div className="absolute inset-y-0 left-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:left-12" />
                    <div className="absolute inset-y-0 right-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:right-12" />
                </div>

                <a
                    className={cn(
                        "group mx-auto flex w-fit items-center gap-3 rounded-full border bg-card px-3 py-1 shadow",
                        "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards transition-all delay-500 duration-500 ease-out"
                    )}
                    href="#contact"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs">Available for new projects</span>
                    <span className="block h-5 border-l" />

                    <ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
                </a>

                <h1
                    className={cn(
                        "text-balance text-center text-4xl md:text-5xl lg:text-6xl tracking-tighter",
                        "text-shadow-[0_0px_50px_theme(--color-foreground/.2)]"
                    )}
                >
                    <BlurWord text="We design websites that turn visitors" delay={0.2} />
                    <br />
                    <BlurWord text="into paying customers." delay={0.8} />
                </h1>

                <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-md animate-in fill-mode-backwards text-center text-base text-foreground/80 tracking-wider delay-200 duration-500 ease-out sm:text-lg md:text-xl">
                    <BlurWord text="Helping startups and businesses grow" delay={2} />
                    <br />
                    <BlurWord text="with high-converting websites." delay={2.5} />
                </p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 0.5 }}
                    className="flex flex-row flex-wrap items-center justify-center gap-3 pt-2"
                >
                    <a href="#contact">
                        <Button className="group relative overflow-hidden rounded-full transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:ring-1 hover:ring-foreground/20 hover:ring-offset-2" variant="secondary">
                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />
                            <PhoneCallIcon data-icon="inline-start" className="size-4 mr-2" />{" "}
                            Book a Call
                        </Button>
                    </a>
                    <Link href="/free-audit">
                        <Button className="group relative overflow-hidden rounded-full transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:ring-1 hover:ring-foreground/20 hover:ring-offset-2">
                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />
                            Get Free Audit{" "}
                            <ArrowRightIcon className="size-4 ms-2 transition-transform duration-300 group-hover:translate-x-1" data-icon="inline-end" />
                        </Button>
                    </Link>
                    <a href="#portfolio">
                        <Button className="group relative overflow-hidden rounded-full transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg" variant="outline">
                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />
                            View My Work
                        </Button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

import {
    SiFigma, SiNextdotjs, SiReact,
    SiStripe, SiVercel, SiGithub, SiSupabase,
    SiFirebase, SiNodedotjs, SiPostgresql, SiGoogleanalytics,
    SiRazorpay, SiHostinger
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export function LogosSection() {
    return (
        <section className="relative space-y-4 border-t pt-6 pb-10">
            <h2 className="text-center font-medium text-lg text-muted-foreground tracking-tight md:text-xl">
                Premium tools we use to craft your <span className="text-foreground">website</span>
            </h2>
            <div className="relative z-10 mx-auto max-w-4xl">
                <LogoCloud logos={logos} />
            </div>
        </section>
    );
}

const logos = [
    {
        name: "Figma",
        component: <SiFigma size={24} />,
    },
    {
        name: "VS Code",
        component: <VscVscode size={24} />,
    },
    {
        name: "Next.js",
        component: <SiNextdotjs size={24} />,
    },
    {
        name: "React",
        component: <SiReact size={24} />,
    },
    {
        name: "Stripe",
        component: <SiStripe size={24} />,
    },
    {
        name: "Vercel",
        component: <SiVercel size={24} />,
    },
    {
        name: "GitHub",
        component: <SiGithub size={24} />,
    },
    {
        name: "Supabase",
        component: <SiSupabase size={24} />,
    },
    {
        name: "Firebase",
        component: <SiFirebase size={24} />,
    },
    {
        name: "Node.js",
        component: <SiNodedotjs size={24} />,
    },
    {
        name: "PostgreSQL",
        component: <SiPostgresql size={24} />,
    },
    {
        name: "Google Analytics",
        component: <SiGoogleanalytics size={24} />,
    },
    {
        name: "Razorpay",
        component: <SiRazorpay size={24} />,
    },
    {
        name: "Hostinger",
        component: <SiHostinger size={24} />,
    },
];
