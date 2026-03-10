"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AliaSerumPage() {
    return (
        <div className="flex flex-col h-screen w-full bg-black">
            {/* Top bar */}
            <div className="flex items-center gap-4 px-4 py-3 border-b border-white/10 bg-black z-10">
                <Link
                    href="/#portfolio"
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Portfolio
                </Link>
                <span className="text-white/30 text-sm">|</span>
                <span className="text-white/60 text-sm font-medium">Alia Skincare Website</span>
                <a
                    href="https://alia-serums-e-commerce.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto text-xs text-white/40 hover:text-white/70 transition-colors underline underline-offset-2"
                >
                    Open in new tab ↗
                </a>
            </div>

            {/* Embedded site */}
            <iframe
                src="https://alia-serums-e-commerce.vercel.app/"
                className="flex-1 w-full border-0"
                title="Alia Skincare Website"
            />
        </div>
    );
}
