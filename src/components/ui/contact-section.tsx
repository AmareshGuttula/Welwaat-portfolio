"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Twitter, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactSection() {
    return (
        <section id="contact" className="relative w-full py-24 lg:py-32 overflow-hidden">
            <div className="container relative px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">
                                Contact
                            </div>
                            <h2 className="text-3xl tracking-tighter sm:text-5xl">
                                Let's build something <span className="text-foreground/60">extraordinary</span> together.
                            </h2>
                            <p className="text-muted-foreground md:text-xl">
                                Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
                            </p>
                        </div>

                        <div className="grid gap-6">
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-xl border bg-background flex items-center justify-center shadow-sm">
                                    <Mail className="size-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                                    <a href="mailto:hello@welwaat.com" className="hover:text-foreground/80 transition-colors">hello@welwaat.com</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-xl border bg-background flex items-center justify-center shadow-sm">
                                    <MapPin className="size-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                                    <p>Based remotely, working worldwide.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            {[Github, Linkedin, Twitter].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="size-10 rounded-full border bg-background flex items-center justify-center hover:bg-muted transition-colors"
                                >
                                    <Icon className="size-5" />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="p-8 rounded-3xl border bg-muted/20"
                    >
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium px-1">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium px-1">Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-background border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20"
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium px-1">Message</label>
                                <textarea
                                    className="w-full bg-background border rounded-xl px-4 py-2.5 text-sm min-h-[120px] focus:outline-none focus:ring-1 focus:ring-foreground/20 resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>
                            <Button className="w-full group relative overflow-hidden rounded-xl" size="lg">
                                <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />
                                <MessageSquare className="size-4 mr-2" />
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
