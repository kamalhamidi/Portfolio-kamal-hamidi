'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
    MapPin,
    ArrowRight,
    Download,
    Github,
    Linkedin,
    Mail,
    Globe,
} from 'lucide-react';
import type { Profile } from '@/types';

interface HeroSectionProps {
    profile: Profile | null;
}

function TypewriterText({ texts }: { texts: string[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const tick = useCallback(() => {
        const currentWord = texts[currentIndex] || '';

        if (!isDeleting) {
            setDisplayText(currentWord.substring(0, displayText.length + 1));
            if (displayText === currentWord) {
                setTimeout(() => setIsDeleting(true), 2000);
                return;
            }
        } else {
            setDisplayText(currentWord.substring(0, displayText.length - 1));
            if (displayText === '') {
                setIsDeleting(false);
                setCurrentIndex((prev) => (prev + 1) % texts.length);
                return;
            }
        }
    }, [currentIndex, displayText, isDeleting, texts]);

    useEffect(() => {
        const speed = isDeleting ? 50 : 100;
        const timer = setTimeout(tick, speed);
        return () => clearTimeout(timer);
    }, [tick, isDeleting]);

    return (
        <span className="text-accent">
            {displayText}
            <span className="animate-typewriter-cursor text-accent">|</span>
        </span>
    );
}

export default function HeroSection({ profile }: HeroSectionProps) {
    const firstName = profile?.full_name?.split(' ')[0] || 'ALEX';
    const lastName = profile?.full_name?.split(' ').slice(1).join(' ') || 'RIVERA';
    const roles = profile?.roles?.length ? profile.roles : ['Developer'];

    const socials = [
        { icon: Github, url: profile?.github_url, label: 'GitHub' },
        { icon: Linkedin, url: profile?.linkedin_url, label: 'LinkedIn' },
        { icon: Globe, url: profile?.website_url, label: 'Website' },
        { icon: Mail, url: profile?.email ? `mailto:${profile.email}` : null, label: 'Email' },
    ].filter((s) => s.url);

    const containerVariants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.1, delayChildren: 0.3 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
    };

    return (
        <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
            {/* Layered backdrop: grid + drifting aurora */}
            <div className="absolute inset-0 bg-grid" />
            <div className="aurora" />
            <div className="gradient-blob gradient-blob-3 opacity-[0.06]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Content — Left */}
                    <motion.div
                        className="lg:col-span-7 space-y-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Availability eyebrow */}
                        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
                            {profile?.availability && (
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-widest text-green-400">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                                    </span>
                                    Available for work
                                </span>
                            )}
                            {profile?.location && (
                                <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
                                    <MapPin size={14} className="text-accent" />
                                    {profile.location}
                                </span>
                            )}
                        </motion.div>

                        {/* Name */}
                        <motion.div variants={itemVariants}>
                            <h1 className="font-display font-light tracking-[0.12em]">
                                <span
                                    className="block gradient-text-shimmer"
                                    style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)', lineHeight: 1.05 }}
                                >
                                    {firstName.toUpperCase()}
                                </span>
                                <span
                                    className="block text-text-primary"
                                    style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)', lineHeight: 1.05 }}
                                >
                                    {lastName.toUpperCase()}
                                </span>
                            </h1>
                        </motion.div>

                        {/* Typewriter */}
                        <motion.div variants={itemVariants} className="flex items-center gap-3 text-xl md:text-2xl font-body font-light">
                            <span className="hidden sm:block w-10 h-[1px] bg-accent/50" />
                            <TypewriterText texts={roles} />
                        </motion.div>

                        {/* CTAs */}
                        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
                            <a href="#contact" className="btn-primary">
                                Contact Me
                                <ArrowRight size={16} />
                            </a>
                            {profile?.cv_url && (
                                <a
                                    href={profile.cv_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-ghost"
                                >
                                    <Download size={16} />
                                    Download CV
                                </a>
                            )}
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-2 py-3 text-sm text-text-secondary hover:text-accent transition-colors group"
                            >
                                View Projects
                                <span className="block w-8 h-[1px] bg-text-secondary group-hover:bg-accent group-hover:w-12 transition-all duration-300" />
                            </a>
                        </motion.div>

                        {/* Socials */}
                        {socials.length > 0 && (
                            <motion.div variants={itemVariants} className="flex items-center gap-3">
                                {socials.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.url!}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="p-2.5 rounded-full glass text-text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <social.icon size={17} />
                                    </a>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Photo — Right */}
                    <motion.div
                        className="lg:col-span-5 flex justify-center relative"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96 animate-float">
                            {/* Conic gradient ring */}
                            <div
                                className="absolute -inset-1 rounded-full animate-spin-slow opacity-60"
                                style={{
                                    background:
                                        'conic-gradient(from 0deg, transparent 0deg, var(--accent) 60deg, transparent 120deg, transparent 180deg, #7b61ff 240deg, transparent 300deg)',
                                    filter: 'blur(6px)',
                                }}
                            />
                            {/* Rotating dashed ring */}
                            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/30 animate-spin-slow" />
                            {/* Glow */}
                            <div className="absolute inset-4 rounded-full bg-accent/10 blur-3xl" />
                            {/* Photo circle */}
                            <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-accent/25 bg-bg-secondary shadow-[0_0_60px_rgba(0,212,255,0.15)]">
                                {profile?.photo_url ? (
                                    <img
                                        src={profile.photo_url}
                                        alt={profile.full_name || 'Profile'}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-6xl font-display font-light text-accent/30">
                                        {firstName[0]}
                                        {lastName[0]}
                                    </div>
                                )}
                            </div>
                            {/* Experience badge */}
                            {profile?.years_experience && (
                                <motion.div
                                    className="absolute -right-2 top-8 glass px-4 py-2 rounded-xl font-body text-sm font-medium text-accent border-accent/30 shadow-[0_0_24px_rgba(0,212,255,0.2)]"
                                    style={{ rotate: '10deg' }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1, type: 'spring' }}
                                >
                                    {profile.years_experience}+ yrs exp
                                </motion.div>
                            )}
                            {/* Projects badge */}
                            {profile?.projects_count ? (
                                <motion.div
                                    className="absolute -left-4 bottom-10 glass px-4 py-2 rounded-xl font-body text-sm font-medium text-[#7b61ff] border-[#7b61ff]/30"
                                    style={{ rotate: '-8deg' }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.2, type: 'spring' }}
                                >
                                    {profile.projects_count}+ projects
                                </motion.div>
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.a
                href="#about"
                aria-label="Scroll to about section"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary hover:text-accent transition-colors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Scroll</span>
                <span className="block w-[1px] h-10 bg-gradient-to-b from-accent to-transparent animate-scroll-hint" />
            </motion.a>
        </section>
    );
}
