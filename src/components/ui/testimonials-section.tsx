"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Alex Johnson",
        company: "TechFlow Systems",
        feedback: "Welwaat transformed our online presence. The attention to detail and performance optimization was beyond our expectations.",
    },
    {
        name: "Sarah Miller",
        company: "Creative Pulse",
        feedback: "Incredible design sensibility. Our conversion rates increased by 40% within two months of launching the new site.",
    },
    {
        name: "David Chen",
        company: "Next Gen SaaS",
        feedback: "A truly professional experience. The tech stack is modern, and the delivery was ahead of schedule.",
    },
];

export function TestimonialsSection() {
    return (
        <section id="testimonials" className="relative w-full py-24 lg:py-32 bg-muted/30">
            <div className="container relative px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">
                        Testimonials
                    </div>
                    <h2 className="text-3xl tracking-tighter sm:text-5xl">
                        What clients say
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative p-8 rounded-2xl border bg-background shadow-sm hover:shadow-md transition-shadow"
                        >
                            <Quote className="absolute top-6 right-6 size-8 text-muted/20" />
                            <p className="text-muted-foreground relative z-10 mb-6 italic">
                                "{t.feedback}"
                            </p>
                            <div className="space-y-0.5">
                                <h4 className="font-bold">{t.name}</h4>
                                <p className="text-xs text-muted-foreground">{t.company}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
