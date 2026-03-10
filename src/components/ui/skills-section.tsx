"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench } from "lucide-react";

const skillCategories = [
    {
        title: "Frontend",
        icon: Code2,
        skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
        title: "Backend",
        icon: Server,
        skills: ["Node.js", "Express", "PHP", "Python", "REST APIs"],
    },
    {
        title: "Database",
        icon: Database,
        skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Prisma"],
    },
    {
        title: "Tools",
        icon: Wrench,
        skills: ["Git", "Docker", "Figma", "Vercel", "Postman"],
    },
];

export function SkillsSection() {
    return (
        <section id="skills" className="relative w-full py-24 lg:py-32">
            <div className="container relative px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">
                        Tech Stack
                    </div>
                    <h2 className="text-3xl tracking-tighter sm:text-5xl">
                        Tools of the Trade
                    </h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl">
                        My comprehensive toolkit for building modern, scalable web solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex flex-col p-6 rounded-2xl border bg-background hover:shadow-lg transition-all duration-300"
                        >
                            <div className="inline-flex p-3 rounded-xl bg-muted/50 border mb-4 text-foreground w-fit">
                                <category.icon className="size-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-4">{category.title}</h3>
                            <ul className="space-y-2">
                                {category.skills.map((skill, i) => (
                                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                        <div className="size-1.5 rounded-full bg-foreground/20" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>

                            {/* Shine effect */}
                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-foreground/5 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1s_ease-in-out]" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
