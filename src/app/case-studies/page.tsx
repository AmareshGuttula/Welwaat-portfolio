import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CaseStudiesPage() {
    return (
        <div className="flex flex-col h-screen w-full bg-background">
            <header className="flex items-center p-4 border-b">
                <Link href="/#projects" className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Portfolio
                </Link>
            </header>
            <main className="flex-1 w-full h-full">
                <iframe
                    src="/website Portfolio Mockup.pdf"
                    className="w-full h-full border-0"
                    title="Case Studies PDF"
                />
            </main>
        </div>
    );
}
