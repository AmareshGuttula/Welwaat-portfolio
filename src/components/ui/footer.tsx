import React from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

type FooterProps = React.ComponentProps<'footer'> & {
    children?: React.ReactNode;
};

export function Footer({ className, ...props }: Omit<FooterProps, 'children'>) {
    return (
        <footer
            className={cn(
                'border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)]',
                className,
            )}
            {...props}
        >
            <div className="relative mx-auto max-w-5xl px-4">
                <div className="relative grid grid-cols-1 border-x md:grid-cols-4 md:divide-x">
                    <div>
                        <SocialCard title="Facebook" href="#" />
                        <LinksGroup
                            title="About Us"
                            links={[
                                { title: 'Pricing', href: '/#services' },
                                { title: 'Testimonials', href: '/#testimonials' },
                                { title: 'FAQs', href: '#' },
                                { title: 'Contact Us', href: '/#contact' },
                                { title: 'Blog', href: '#' },
                            ]}
                        />
                    </div>
                    <div>
                        <SocialCard title="Youtube" href="#" />
                        <LinksGroup
                            title="Support"
                            links={[
                                { title: 'Help Center', href: '#' },
                                { title: 'Terms', href: '#' },
                                { title: 'Privacy', href: '#' },
                                { title: 'Security', href: '#' },
                                { title: 'Cookie Policy', href: '#' },
                            ]}
                        />
                    </div>

                    <div>
                        <SocialCard title="Twitter" href="#" />
                        <LinksGroup
                            title="Community"
                            links={[
                                { title: 'Forum', href: '#' },
                                { title: 'Events', href: '#' },
                                { title: 'Partners', href: '#' },
                                { title: 'Affiliates', href: '#' },
                                { title: 'Career', href: '#' },
                            ]}
                        />
                    </div>
                    <div>
                        <SocialCard title="Instagram" href="#" />
                        <LinksGroup
                            title="Press"
                            links={[
                                { title: 'Investors', href: '#' },
                                { title: 'Terms of Use', href: '#' },
                                { title: 'Privacy Policy', href: '#' },
                                { title: 'Cookie Policy', href: '#' },
                                { title: 'Legal', href: '#' },
                            ]}
                        />
                    </div>
                </div>
            </div>
            <div className="flex justify-center border-t p-3">
                <p className="text-muted-foreground text-xs">
                    © {new Date().getFullYear()} Welwaat. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

interface LinksGroupProps {
    title: string;
    links: { title: string; href: string }[];
}
function LinksGroup({ title, links }: LinksGroupProps) {
    return (
        <div className="p-2">
            <h3 className="text-foreground/75 mt-2 mb-4 text-xs font-medium tracking-wider uppercase">
                {title}
            </h3>
            <ul>
                {links.map((link) => (
                    <li key={link.title}>
                        <a
                            href={link.href}
                            className="text-muted-foreground hover:text-foreground text-xs transition-colors"
                        >
                            {link.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function SocialCard({ title, href }: { title: string; href: string }) {
    return (
        <a
            href={href}
            className="hover:bg-accent hover:text-accent-foreground flex items-center justify-between border-t border-b p-2 text-sm md:border-t-0 transition-colors"
        >
            <span className="font-medium">{title}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
    );
}
