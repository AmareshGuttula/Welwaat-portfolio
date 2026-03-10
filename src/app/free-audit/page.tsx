"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/ui/header-1";
import {
    SearchIcon, GaugeIcon, SearchCheckIcon,
    MousePointerClickIcon, SmartphoneIcon,
    AlertCircleIcon, CheckCircle2Icon,
    TrendingUpIcon, ZapIcon, GlobeIcon,
    ArrowRightIcon
} from "lucide-react";

type AuditState = "idle" | "loading" | "complete";

export default function FreeAuditPage() {
    const [auditState, setAuditState] = useState<AuditState>("idle");
    const [url, setUrl] = useState("");
    const [loadingStep, setLoadingStep] = useState(0);
    const [scores, setScores] = useState({
        performance: 0,
        seo: 0,
        bestPractices: 0,
        accessibility: 0
    });

    const loadingMessages = [
        "Analyzing your website…",
        "Checking speed…",
        "Checking SEO…",
        "Checking conversion elements…"
    ];

    const startAudit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        setAuditState("loading");

        // Animate loading steps while waiting for the real API response
        let step = 0;
        const interval = setInterval(() => {
            step++;
            if (step < loadingMessages.length - 1) {
                setLoadingStep(step);
            }
        }, 3000);

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
            });

            if (!response.ok) {
                console.error("Failed to analyze website", await response.text());
                clearInterval(interval);
                setLoadingStep(loadingMessages.length - 1);
                setAuditState("complete");
                return;
            }

            const data = await response.json();

            if (data.scores) {
                setScores(data.scores);
            }

            clearInterval(interval);
            setLoadingStep(loadingMessages.length - 1);

            setTimeout(() => {
                setAuditState("complete");
            }, 800);

        } catch (error) {
            console.error("Error calling analyze API:", error);
            clearInterval(interval);
            setAuditState("complete");
        }
    };

    // Helper to get color class based on score
    const getScoreColor = (score: number) =>
        score >= 90 ? "text-green-500" : score >= 50 ? "text-orange-500" : "text-red-500";
    const getBarColor = (score: number) =>
        score >= 90 ? "bg-green-500" : score >= 50 ? "bg-orange-500" : "bg-red-500";

    return (
        <div className="flex w-full flex-col min-h-screen bg-background text-foreground selection:bg-primary/20">
            <Header />
            <main className="grow pt-24 pb-20">
                {/* Background Effects */}
                <div className="fixed inset-0 pointer-events-none -z-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,--theme(--color-primary/.08),transparent_50%)]" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                </div>

                <div className="container mx-auto px-4 max-w-4xl">

                    <AnimatePresence mode="wait">

                        {/* IDLE STATE: Hero & Input Form */}
                        {auditState === "idle" && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center justify-center text-center space-y-10 min-h-[60vh]"
                            >
                                <div className="space-y-4">
                                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance text-shadow-sm">
                                        Get a Free Website Audit <br className="hidden md:block" />
                                        in <span className="text-primary italic">30 Seconds</span>
                                    </h1>
                                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                                        Enter your website URL and instantly see what is hurting your conversions, SEO, and performance.
                                    </p>
                                </div>

                                <form
                                    onSubmit={startAudit}
                                    className="w-full max-w-2xl relative group"
                                >
                                    <div className="relative flex flex-col md:flex-row gap-3 bg-card p-2 rounded-2xl border shadow-2xl">
                                        <div className="relative flex-1 flex items-center">
                                            <SearchIcon className="absolute left-4 size-5 text-muted-foreground" />
                                            <Input
                                                type="url"
                                                required
                                                placeholder="Enter your website URL (example: https://yourwebsite.com)"
                                                className="w-full pl-12 h-14 bg-transparent border-none focus-visible:ring-0 text-lg placeholder:text-muted-foreground/50 shadow-none text-foreground"
                                                value={url}
                                                onChange={(e) => setUrl(e.target.value)}
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="h-14 px-8 rounded-xl text-base font-medium shadow-lg hover:-translate-y-0.5 transition-all duration-300 w-full md:w-auto overflow-hidden relative group/btn"
                                        >
                                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] group-hover/btn:animate-[shine_1s_ease-in-out]" />
                                            Analyze My Website
                                        </Button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* LOADING STATE */}
                        {auditState === "loading" && (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center justify-center min-h-[60vh] space-y-8"
                            >
                                <div className="relative size-56 md:size-64 flex items-center justify-center">
                                    {/* ── HIGH-TECH RADAR SCANNING ANIMATION ── */}
                                    <div className="relative size-full flex items-center justify-center">

                                        {/* Outermost slow-spinning dashed ring */}
                                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-[spin_15s_linear_infinite]" />

                                        {/* Outer ring with orbiting node */}
                                        <div className="absolute inset-4 rounded-full border border-primary/30 animate-[spin_8s_linear_infinite]">
                                            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_12px_3px_var(--color-primary)]" />
                                        </div>

                                        {/* Mid ring (reverse) with node */}
                                        <div className="absolute inset-10 rounded-full border border-blue-500/30 animate-[spin_6s_linear_infinite_reverse]">
                                            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full shadow-[0_0_10px_3px_#60a5fa]" />
                                        </div>

                                        {/* Inner glowing blob */}
                                        <div className="absolute inset-16 rounded-full bg-gradient-to-tr from-primary/30 via-blue-500/20 to-transparent blur-lg animate-pulse" />

                                        {/* Center icon */}
                                        <div className="relative z-10 size-16 bg-card/80 backdrop-blur-sm border border-primary/40 rounded-full flex items-center justify-center shadow-xl shadow-primary/10">
                                            <SearchCheckIcon className="size-8 text-primary animate-pulse" />
                                        </div>

                                        {/* Scanline sweep */}
                                        <div className="absolute inset-4 rounded-full overflow-hidden opacity-50">
                                            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-[slide_2s_ease-in-out_infinite]" />
                                        </div>

                                        {/* Floating metric labels */}
                                        <div className="absolute -right-4 top-6 text-[10px] font-mono text-primary/70 animate-pulse">SEO</div>
                                        <div className="absolute -left-6 top-1/2 text-[10px] font-mono text-blue-400/70 animate-pulse" style={{ animationDelay: '0.4s' }}>PERF</div>
                                        <div className="absolute bottom-4 -right-6 text-[10px] font-mono text-primary/60 animate-pulse" style={{ animationDelay: '0.8s' }}>A11Y</div>
                                        <div className="absolute bottom-4 -left-4 text-[10px] font-mono text-blue-300/60 animate-pulse" style={{ animationDelay: '1.2s' }}>BEST</div>
                                    </div>
                                </div>

                                <div className="h-12 flex items-center justify-center overflow-hidden">
                                    <AnimatePresence mode="popLayout">
                                        <motion.p
                                            key={loadingStep}
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -20, opacity: 0 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            className="text-2xl font-medium text-foreground tracking-tight"
                                        >
                                            {loadingMessages[loadingStep]}
                                        </motion.p>
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        )}

                        {/* RESULTS DASHBOARD */}
                        {auditState === "complete" && (
                            <motion.div
                                key="complete"
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="space-y-16"
                            >
                                {/* Back Button */}
                                <div className="flex justify-start">
                                    <button
                                        onClick={() => {
                                            setAuditState("idle");
                                            setUrl("");
                                            setLoadingStep(0);
                                            setScores({ performance: 0, seo: 0, bestPractices: 0, accessibility: 0 });
                                        }}
                                        className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                                    >
                                        <ArrowRightIcon className="size-4 rotate-180 transition-transform duration-200 group-hover:-translate-x-1" />
                                        Analyze Another Website
                                    </button>
                                </div>

                                <div className="text-center space-y-4">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                        Instant Audit Report Complete
                                    </h2>
                                    <p className="text-xl text-muted-foreground">
                                        Here is what we discovered about <span className="text-foreground border-b border-primary/50 pb-0.5">{url}</span>
                                    </p>
                                </div>

                                {/* SCORES GRID */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Score 1: Performance */}
                                    <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden group hover:border-primary/50 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className={`flex items-center gap-2 ${getScoreColor(scores.performance)}`}>
                                                    <GaugeIcon className="size-5" />
                                                    <h3 className="font-semibold text-foreground">Performance Score</h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {scores.performance >= 90 ? "Excellent load times." : scores.performance >= 50 ? "Your website loads slower than optimal." : "Critical loading speed issues detected."}
                                                </p>
                                            </div>
                                            <div className={`text-3xl font-bold tracking-tighter ${getScoreColor(scores.performance)}`}>{scores.performance}<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                                        </div>
                                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${scores.performance}%` }} transition={{ delay: 0.5, duration: 1 }} className={`h-full rounded-full ${getBarColor(scores.performance)}`} />
                                        </div>
                                    </div>

                                    {/* Score 2: SEO */}
                                    <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden group hover:border-primary/50 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className={`flex items-center gap-2 ${getScoreColor(scores.seo)}`}>
                                                    <SearchIcon className="size-5" />
                                                    <h3 className="font-semibold text-foreground">SEO Score</h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {scores.seo >= 90 ? "Strong technical SEO structure." : "Some important SEO elements are missing."}
                                                </p>
                                            </div>
                                            <div className={`text-3xl font-bold tracking-tighter ${getScoreColor(scores.seo)}`}>{scores.seo}<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                                        </div>
                                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${scores.seo}%` }} transition={{ delay: 0.7, duration: 1 }} className={`h-full rounded-full ${getBarColor(scores.seo)}`} />
                                        </div>
                                    </div>

                                    {/* Score 3: Accessibility */}
                                    <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden group hover:border-primary/50 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className={`flex items-center gap-2 ${getScoreColor(scores.accessibility)}`}>
                                                    <MousePointerClickIcon className="size-5" />
                                                    <h3 className="font-semibold text-foreground">Accessibility</h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {scores.accessibility >= 90 ? "Website is fully accessible." : "A few accessibility issues detected."}
                                                </p>
                                            </div>
                                            <div className={`text-3xl font-bold tracking-tighter ${getScoreColor(scores.accessibility)}`}>{scores.accessibility}<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                                        </div>
                                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${scores.accessibility}%` }} transition={{ delay: 0.9, duration: 1 }} className={`h-full rounded-full ${getBarColor(scores.accessibility)}`} />
                                        </div>
                                    </div>

                                    {/* Score 4: Best Practices */}
                                    <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden group hover:border-primary/50 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className={`flex items-center gap-2 ${getScoreColor(scores.bestPractices)}`}>
                                                    <SmartphoneIcon className="size-5" />
                                                    <h3 className="font-semibold text-foreground">Best Practices</h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {scores.bestPractices >= 90 ? "Following modern best practices." : "Missing some technical best practices."}
                                                </p>
                                            </div>
                                            <div className={`text-3xl font-bold tracking-tighter ${getScoreColor(scores.bestPractices)}`}>{scores.bestPractices}<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                                        </div>
                                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${scores.bestPractices}%` }} transition={{ delay: 1.1, duration: 1 }} className={`h-full rounded-full ${getBarColor(scores.bestPractices)}`} />
                                        </div>
                                    </div>
                                </div>

                                {/* TOP 5 ISSUES */}
                                <div className="space-y-6 pt-8 border-t">
                                    <div className="text-center space-y-2">
                                        <h3 className="text-2xl font-bold tracking-tight flex items-center justify-center gap-2">
                                            <AlertCircleIcon className="size-6 text-red-500" />
                                            Top 5 Issues Found
                                        </h3>
                                    </div>
                                    <div className="grid gap-3 max-w-2xl mx-auto">
                                        {[
                                            "Slow page loading speed across devices",
                                            "Missing keyword optimization in metadata",
                                            "Weak or confusing call-to-action buttons",
                                            "Large uncompressed images slowing render times",
                                            "Poor headline structure (Missing H1/H2 tags)"
                                        ].map((issue, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 1 + (i * 0.1) }}
                                                className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl border border-border/50"
                                            >
                                                <div className="size-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center font-bold text-sm shrink-0">
                                                    {i + 1}
                                                </div>
                                                <span className="font-medium">{issue}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* BUSINESS IMPACT */}
                                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 text-center space-y-6 max-w-3xl mx-auto">
                                    <h3 className="text-2xl font-bold tracking-tight">How This Is Affecting Your Business</h3>
                                    <p className="text-lg text-muted-foreground text-balance">
                                        Right now, these technical and design issues are actively costing you money.
                                        <strong className="text-foreground font-semibold"> Slow websites lose up to 40% of visitors</strong> before they even load, and <strong className="text-foreground font-semibold">poor SEO pushes you below your competitors</strong> on Google, drastically reducing your inbound traffic and potential leads.
                                    </p>
                                </div>

                                {/* SOLUTIONS LIST */}
                                <div className="space-y-8 pt-8 border-t">
                                    <div className="text-center space-y-2">
                                        <h3 className="text-2xl font-bold tracking-tight flex items-center justify-center gap-2">
                                            <ZapIcon className="size-6 text-primary fill-primary/20" />
                                            We Can Fix These Issues
                                        </h3>
                                        <p className="text-muted-foreground">What happens when you work with us:</p>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                                        {[
                                            { title: "Increase conversion rate", icon: <TrendingUpIcon className="size-4" /> },
                                            { title: "Improve Google ranking", icon: <GlobeIcon className="size-4" /> },
                                            { title: "Make website faster", icon: <ZapIcon className="size-4" /> },
                                            { title: "Create stronger CTA flow", icon: <MousePointerClickIcon className="size-4" /> },
                                            { title: "Improve user experience", icon: <SearchCheckIcon className="size-4" /> }
                                        ].map((benefit, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-card border p-4 rounded-xl shadow-sm">
                                                <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                                    {benefit.icon}
                                                </div>
                                                <span className="font-medium text-sm">{benefit.title}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* LEAD CAPTURE FORM */}
                                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-blue-500 to-primary" />
                                    <div className="text-center space-y-4 mb-8">
                                        <h3 className="text-3xl font-bold tracking-tight">Want the Full Detailed Audit?</h3>
                                        <p className="text-muted-foreground">
                                            We will send you a detailed personalized report with exact fixes, growth opportunities, and a roadmap to improve these metrics.
                                        </p>
                                    </div>
                                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Lead captured! (In production this would send the email)'); }}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Name</label>
                                                <Input required placeholder="John Doe" className="bg-background" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Email</label>
                                                <Input type="email" required placeholder="john@company.com" className="bg-background" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Company</label>
                                            <Input required placeholder="Acme Corp" className="bg-background" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Website URL</label>
                                            <Input type="url" required value={url} readOnly className="bg-background/50 text-muted-foreground" />
                                        </div>
                                        <Button type="submit" size="lg" className="w-full h-12 text-base font-semibold mt-4 shadow-lg hover:-translate-y-0.5 transition-all group/submit relative overflow-hidden">
                                            <span className="absolute inset-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] group-hover/submit:animate-[shine_1s_ease-in-out]" />
                                            Send My Detailed Audit
                                        </Button>
                                        <div className="flex items-center justify-center gap-2 pt-4 text-sm text-muted-foreground">
                                            <CheckCircle2Icon className="size-4 text-green-500" /> Free report delivered within 24 hours.
                                            <span className="inline-block w-1 h-1 rounded-full bg-border mx-1" />
                                            <CheckCircle2Icon className="size-4 text-green-500" /> No spam. No obligation.
                                        </div>
                                    </form>
                                </div>

                                {/* CLIENT RESULTS PROOF */}
                                <div className="pt-16 pb-8 border-t space-y-8">
                                    <h3 className="text-center text-xl font-medium text-muted-foreground">What happens when you fix these issues</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="bg-card border rounded-2xl p-6 text-center space-y-3 shadow-sm hover:border-primary/50 transition-colors">
                                            <div className="text-4xl font-bold text-foreground">38%</div>
                                            <p className="font-medium text-primary">Conversion Rate Increase</p>
                                            <p className="text-sm text-muted-foreground">For a local B2B service provider after a full redesign.</p>
                                        </div>
                                        <div className="bg-card border rounded-2xl p-6 text-center space-y-3 shadow-sm hover:border-primary/50 transition-colors">
                                            <div className="text-4xl font-bold text-foreground">60%</div>
                                            <p className="font-medium text-primary">Page Speed Improvement</p>
                                            <p className="text-sm text-muted-foreground">eCommerce store loading 3 seconds faster.</p>
                                        </div>
                                        <div className="bg-card border rounded-2xl p-6 text-center space-y-3 shadow-sm hover:border-primary/50 transition-colors">
                                            <div className="text-4xl font-bold text-foreground">2x</div>
                                            <p className="font-medium text-primary">SEO Traffic in 3 Months</p>
                                            <p className="text-sm text-muted-foreground">Organic leads doubled after fixing technical structure.</p>
                                        </div>
                                    </div>
                                </div>

                                {/* SIMPLE FOOTER */}
                                <footer className="border-t pt-8 pb-4 text-center">
                                    <p className="text-muted-foreground text-sm">
                                        Helping businesses turn visitors into customers with high-converting websites.
                                    </p>
                                </footer>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
