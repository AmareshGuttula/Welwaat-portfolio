"use client";

import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section id="about" className="relative w-full py-24 lg:py-32 bg-muted/30">
            <div className="container relative px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">
                            About Me
                        </div>
                        <h2 className="text-3xl tracking-tighter sm:text-5xl">
                            Passionate about building <span className="text-foreground/60">digital experiences</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            With several years of experience in the digital space, I specialize in creating high-converting websites that blend aesthetic excellence with technical performance. My approach is centered on understanding business goals and translating them into seamless user journeys.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                            <div className="space-y-2">
                                <h3 className="font-bold text-lg">Core Specialization</h3>
                                <p className="text-sm text-muted-foreground">Modern Web Apps, Brand Identity, & UX Optimization.</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-bold text-lg">Experience Summary</h3>
                                <p className="text-sm text-muted-foreground">Helping startups and established businesses grow through digital innovation.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative aspect-square max-w-md mx-auto"
                    >
                        <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-foreground/10 animate-[spin_20s_linear_infinite]" />
                        <div className="absolute inset-4 rounded-3xl bg-background border flex items-center justify-center p-8 text-center">
                            <div className="space-y-2">
                                <div className="text-4xl font-bold">Welwaat</div>
                                <div className="text-sm text-muted-foreground italic">"Simplicity is the ultimate sophistication."</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
