'use client';
import React from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);
    const { theme, setTheme } = useTheme();

    const links = [
        { label: 'Home', href: '/#home' },
        { label: 'Services', href: '/#services' },
        { label: 'Case Studies', href: '/#projects' },
        { label: 'Portfolio', href: '/#portfolio' },
        { label: 'About', href: '/#about' },
        { label: 'Testimonials', href: '/#testimonials' },
        { label: 'Contact', href: '/#contact' },
        { label: 'Book a Call', href: '/#contact' },
    ];

    React.useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const isDark = theme === 'dark';

    return (
        <header
            className={cn('sticky top-0 z-50 w-full border-b border-transparent', {
                'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg':
                    scrolled,
            })}
        >
            <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
                <Link href="/" className="hover:bg-accent rounded-md p-2">
                    <WordmarkIcon className="h-4" />
                </Link>
                <div className="hidden items-center gap-2 md:flex">
                    {links.map((link) => (
                        <Link key={link.label} className={buttonVariants({ variant: 'ghost' })} href={link.href}>
                            {link.label}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    {/* Premium Day/Night Animated Theme Switch */}
                    <button
                        onClick={() => setTheme(isDark ? 'light' : 'dark')}
                        className={cn(
                            "relative flex h-8 w-16 cursor-pointer items-center rounded-full p-1 transition-all duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 overflow-hidden",
                            isDark
                                ? "bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 shadow-[inset_0_2px_4px_rgba(0,0,0,0.7)] border border-neutral-800"
                                : "bg-gradient-to-br from-sky-300 via-sky-400 to-blue-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08)]"
                        )}
                        aria-label="Toggle theme"
                        role="switch"
                        aria-checked={isDark}
                    >
                        {/* Dark Mode Background - Stars */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            initial={false}
                            animate={{ opacity: isDark ? 1 : 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="absolute top-1.5 left-2 size-[3px] rounded-full bg-white/90 shadow-[0_0_3px_1px_rgba(255,255,255,0.6)] animate-pulse" />
                            <div className="absolute bottom-2 left-5 size-[2px] rounded-full bg-white/80 shadow-[0_0_2px_1px_rgba(255,255,255,0.5)]" style={{ animationDelay: '0.3s' }} />
                            <div className="absolute top-3 left-8 size-[2px] rounded-full bg-white/70 shadow-[0_0_2px_rgba(255,255,255,0.4)] animate-pulse" style={{ animationDelay: '0.7s' }} />
                            <div className="absolute top-1 left-6 size-[1.5px] rounded-full bg-white/50" />
                            <div className="absolute bottom-1.5 left-3 size-[1.5px] rounded-full bg-white/40 animate-pulse" style={{ animationDelay: '1s' }} />
                        </motion.div>

                        {/* Light Mode Background - Clouds */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            initial={false}
                            animate={{ opacity: isDark ? 0 : 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <motion.div
                                className="absolute top-1 right-2 h-2 w-5 rounded-full bg-white/80 shadow-sm"
                                initial={false}
                                animate={{ x: isDark ? 8 : 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                            />
                            <motion.div
                                className="absolute bottom-1.5 right-5 h-1.5 w-3.5 rounded-full bg-white/60"
                                initial={false}
                                animate={{ x: isDark ? 6 : 0 }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
                            />
                            <motion.div
                                className="absolute top-3.5 right-8 h-1 w-2.5 rounded-full bg-white/40"
                                initial={false}
                                animate={{ x: isDark ? 4 : 0 }}
                                transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                            />
                        </motion.div>

                        {/* The Sliding Thumb Knob */}
                        <motion.div
                            className={cn(
                                "relative flex size-6 items-center justify-center rounded-full z-10",
                                isDark
                                    ? "bg-neutral-800 border border-neutral-700 shadow-[0_0_6px_1px_rgba(255,255,255,0.05)]"
                                    : "bg-white border border-white/80 shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                            )}
                            layout
                            initial={false}
                            transition={{ type: "spring", stiffness: 500, damping: 28 }}
                            style={{ marginLeft: isDark ? "32px" : "0px" }}
                        >
                            <AnimatePresence mode="popLayout" initial={false}>
                                {isDark ? (
                                    <motion.div
                                        key="moon-icon"
                                        initial={{ rotate: -180, scale: 0, opacity: 0 }}
                                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                                        exit={{ rotate: 180, scale: 0, opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 20 }}
                                        className="absolute"
                                    >
                                        <Moon className="size-3.5 text-neutral-400" fill="currentColor" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="sun-icon"
                                        initial={{ rotate: 180, scale: 0, opacity: 0 }}
                                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                                        exit={{ rotate: -180, scale: 0, opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 20 }}
                                        className="absolute"
                                    >
                                        <Sun className="size-3.5 text-amber-500" fill="currentColor" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </button>
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setOpen(!open)}
                        className="md:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label="Toggle menu"
                    >
                        <MenuToggleIcon open={open} className="size-5" duration={300} />
                    </Button>
                </div>
            </nav>
            <MobileMenu open={open} className="flex flex-col justify-between gap-2">
                <div className="grid gap-y-2">
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            className={buttonVariants({
                                variant: 'ghost',
                                className: 'justify-start',
                            })}
                            href={link.href}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </MobileMenu>
        </header >
    );
}

type MobileMenuProps = React.ComponentProps<'div'> & {
    open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
    if (!open || typeof window === 'undefined') return null;

    return createPortal(
        <div
            id="mobile-menu"
            className={cn(
                'bg-background/95 supports-[backdrop-filter]:bg-background/50 backdrop-blur-lg',
                'fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y md:hidden',
            )}
        >
            <div
                data-slot={open ? 'open' : 'closed'}
                className={cn(
                    'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
                    'size-full p-4',
                    className,
                )}
                {...props}
            >
                {children}
            </div>
        </div>,
        document.body,
    );
}



export const WordmarkIcon = (props: React.ComponentProps<"div">) => (
    <div className={cn("text-xl font-bold tracking-tight lowercase flex items-center", props.className)}>
        wel<span className="text-foreground/80">waat</span>
    </div>
);
