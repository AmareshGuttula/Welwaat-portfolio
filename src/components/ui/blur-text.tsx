"use client";

import { cn } from "@/lib/utils";
import { motion, Variants } from "framer-motion";

interface BlurIntProps {
    word: string;
    className?: string;
    variant?: {
        hidden: { filter: string; opacity: number };
        visible: { filter: string; opacity: number };
    };
    duration?: number;
}

export const BlurText = ({
    word,
    className,
    variant,
    duration = 0.8,
}: BlurIntProps) => {
    const defaultVariants = {
        hidden: { filter: "blur(10px)", opacity: 0 },
        visible: { filter: "blur(0px)", opacity: 1 },
    };
    const combinedVariants = variant || defaultVariants;

    return (
        <span className={cn("inline-block", className)}>
            {word.split("").map((char, i) => (
                <motion.span
                    key={i}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={combinedVariants}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: duration,
                        delay: i * 0.05,
                    }}
                    className="inline-block"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
};

export const BlurWord = ({
    text,
    className,
    delay = 0,
}: {
    text: string;
    className?: string;
    delay?: number;
}) => {
    return (
        <span className={cn("inline-block", className)}>
            {text.split(" ").map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: delay + i * 0.15,
                        ease: "easeOut",
                    }}
                    className="inline-block mr-2 last:mr-0"
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
};
