'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Profile } from '@/types';

const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Certifications', href: '#certifications', id: 'certifications' },
    { label: 'Contact', href: '#contact', id: 'contact' },
];

interface NavbarProps {
    profile: Profile | null;
}

export default function Navbar({ profile }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll-spy: highlight the section currently in view
    useEffect(() => {
        const sections = navLinks
            .map((l) => document.getElementById(l.id))
            .filter((el): el is HTMLElement => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );

        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const initials = profile?.full_name
        ?.split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('') || 'P';

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    scrolled
                        ? 'bg-bg-primary/70 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
                        : 'bg-transparent'
                )}
            >
                {/* Scroll progress bar */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent via-[#7b61ff] to-[#ff6b9d]"
                    style={{ scaleX: progress }}
                />

                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <a href="#" className="group flex items-center gap-3">
                        <span className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-accent/30 bg-accent/5 font-display text-sm tracking-widest text-accent transition-all duration-300 group-hover:bg-accent/15 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]">
                            {initials.toUpperCase()}
                        </span>
                        <span className="hidden sm:block font-display text-lg font-light tracking-[0.25em] text-text-primary">
                            {profile?.full_name?.split(' ')[0]?.toUpperCase() || 'PORTFOLIO'}
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full glass">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        'relative px-4 py-1.5 text-sm rounded-full transition-colors duration-200 font-body',
                                        isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 rounded-full bg-accent/10 border border-accent/25"
                                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.label}</span>
                                </a>
                            );
                        })}
                    </div>

                    {/* Contact CTA */}
                    <a
                        href="#contact"
                        className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-sm border border-accent/30 text-accent rounded-full hover:bg-accent/10 hover:shadow-[0_0_24px_rgba(0,212,255,0.25)] transition-all duration-300"
                    >
                        <Sparkles size={14} />
                        Let&apos;s Talk
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-text-primary p-2"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 bg-bg-primary/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8"
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 + i * 0.08 }}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-baseline gap-4 text-3xl font-display font-light tracking-wider text-text-primary hover:text-accent transition-colors"
                            >
                                <span className="text-xs font-mono text-accent/60">0{i + 1}</span>
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
