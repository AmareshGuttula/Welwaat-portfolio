"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    const features = [
        "Conversion-focused website design",
        "SEO-optimized structure for higher visibility",
        "Fast, responsive, and mobile-friendly websites",
        "Strategic layouts that turn visitors into leads",
    ];

    return (
        <section id="about" className="py-24 bg-background relative overflow-hidden">

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Side: Content */}
                    <motion.div
                        className="flex flex-col gap-6"
                        {...fadeIn}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 w-fit">
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">Our Story</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                            We build websites that convert visitors into <span className="text-primary italic">customers.</span>
                        </h2>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Founded on the principles of excellence and innovation, we are a team of developers,
                            designers, and problem solvers. We don't just build websites; we create experiences
                            that drive conversions and help businesses grow.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                    <span className="text-foreground/80 text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all flex items-center gap-2 group"
                            >
                                Work with us
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <a href="#services" className="px-6 py-3 rounded-xl bg-foreground/5 border border-foreground/10 text-foreground font-semibold hover:bg-foreground/10 transition-all">
                                Learn more
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Side: Visual Element */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="aspect-square relative rounded-3xl overflow-hidden border border-foreground/10 bg-gradient-to-br from-foreground/5 to-transparent p-8">
                            {/* Abstract decorative elements */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 border-2 border-foreground/5 rounded-full animate-[spin_20s_linear_infinite]" />
                                <div className="absolute w-48 h-48 border-2 border-primary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                                <div className="absolute w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse" />
                            </div>

                            {/* Stats/Metrics overlay */}
                            <div className="absolute top-8 left-8 p-4 rounded-2xl bg-background/60 backdrop-blur-md border border-foreground/10 shadow-2xl">
                                <p className="text-2xl font-bold text-foreground">96%</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-tighter">Client Satisfaction</p>
                            </div>

                            <div className="absolute bottom-12 right-8 p-4 rounded-2xl bg-background/60 backdrop-blur-md border border-foreground/10 shadow-2xl">
                                <p className="text-2xl font-bold text-foreground">15+</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-tighter">Projects Delivered</p>
                            </div>

                            {/* Floating image */}
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-foreground/20 overflow-hidden shadow-2xl flex items-center justify-center cursor-pointer transition-[filter] duration-500 grayscale hover:grayscale-0 z-10"
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, 0]
                                }}
                                whileHover={{
                                    scale: 1.5,
                                    y: 0,
                                    rotate: 0,
                                    transition: { duration: 0.3 }
                                }}
                                transition={{
                                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                                    rotate: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                                    default: { duration: 0.3 }
                                }}
                            >
                                <Image
                                    src="/my image.png"
                                    alt="About Image"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
