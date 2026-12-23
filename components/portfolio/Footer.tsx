'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import type { Profile } from '@/types';

interface FooterProps {
    profile: Profile | null;
}

const footerLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Contact', href: '/#contact' },
];

export default function Footer({ profile }: FooterProps) {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShowTop(window.scrollY > 500);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };

    const socials = [
        { icon: Github, url: profile?.github_url, label: 'GitHub' },
        { icon: Linkedin, url: profile?.linkedin_url, label: 'LinkedIn' },
        { icon: Mail, url: profile?.email ? `mailto:${profile.email}` : null, label: 'Email' },
    ].filter((s) => s.url);

    return (
        <footer className="relative border-t border-border overflow-hidden">
            {/* Top edge glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Identity */}
                    <div className="text-center md:text-left">
                        <p className="font-display text-lg tracking-[0.2em] text-text-primary">
                            {profile?.full_name?.toUpperCase() || 'PORTFOLIO'}
                        </p>
                        <p className="text-xs text-text-secondary font-body mt-1">
                            Ideas into meaningful work.
                        </p>
                    </div>

                    {/* Nav */}
                    <nav className="flex flex-wrap justify-center gap-6">
                        {footerLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="inline-flex min-h-11 items-center text-sm text-text-secondary hover:text-accent transition-colors link-underline"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Socials */}
                    {socials.length > 0 && (
                        <div className="flex items-center gap-2">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.url!}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="social-icon"
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-secondary font-body">
                        © {new Date().getFullYear()} {profile?.full_name || 'Portfolio'}. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <a
                            href="/privacy-policy"
                            className="inline-flex min-h-11 items-center text-xs text-text-secondary hover:text-text-primary transition-colors"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="/admin/login"
                            className="inline-flex min-h-11 items-center text-xs text-text-secondary hover:text-text-primary transition-colors"
                        >
                            Admin
                        </a>
                    </div>
                </div>
            </div>

            {/* Back to top */}
            <AnimatePresence>
                {showTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={scrollToTop}
                        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-30 p-3 min-h-11 min-w-11 rounded-full bg-accent text-bg-primary shadow-[0_4px_24px_rgba(0,212,255,0.4)] hover:-translate-y-1 transition-transform"
                        aria-label="Back to top"
                    >
                        <ArrowUp size={18} />
                    </motion.button>
                )}
            </AnimatePresence>
        </footer>
    );
}
