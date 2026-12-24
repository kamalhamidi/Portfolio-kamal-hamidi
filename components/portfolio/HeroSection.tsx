'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, Globe } from 'lucide-react';
import type { Profile } from '@/types';

export default function HeroSection({ profile }: { profile: Profile | null }) {
    const name = profile?.full_name || 'Kamal Hamidi';
    const parts = name.trim().split(/\s+/);
    const roles = profile?.roles?.length ? profile.roles : ['Data Scientist & AI Engineer'];
    const socials = [
        { icon: Github, url: profile?.github_url, label: 'GitHub' },
        { icon: Linkedin, url: profile?.linkedin_url, label: 'LinkedIn' },
        { icon: Globe, url: profile?.website_url, label: 'Website' },
        { icon: Mail, url: profile?.email ? `mailto:${profile.email}` : null, label: 'Email' },
    ].filter((social) => social.url);

    return (
        <section id="home" className="hero-section relative overflow-hidden">
            <div className="hero-glow" aria-hidden="true" />
            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
                <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-w-0">
                        <div className="flex flex-wrap items-center gap-4 mb-7">
                            <span className="section-label">Ideas. Data. Impact.</span>
                            {profile?.availability && <span className="availability-badge"><span />Available for work</span>}
                        </div>
                        <h1 className="hero-name">
                            {parts[0]}<br /><span>{parts.slice(1).join(' ')}</span>
                        </h1>
                        <p className="mt-6 text-xl sm:text-2xl text-text-primary leading-relaxed">{roles[0]}</p>
                        <p className="mt-4 max-w-xl text-base sm:text-lg text-text-secondary leading-relaxed">
                            {roles.length > 1 ? roles.slice(1).join(' · ') : 'Thoughtful solutions, built with curiosity and a focus on real-world impact.'}
                        </p>
                        <div className="hero-actions flex flex-wrap gap-3 mt-8">
                            <a href="#projects" className="btn-primary">Explore my work <ArrowUpRight size={18} /></a>
                            <a href="#contact" className="btn-ghost">Let&apos;s talk <Mail size={16} /></a>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 mt-8">
                            {socials.map((social) => <a key={social.label} href={social.url!} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="social-icon"><social.icon size={18} /></a>)}
                            {profile?.cv_url && <a href={profile.cv_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary hover:text-accent"><Download size={16} />Download CV</a>}
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} className="portrait-card">
                        <div className="portrait-image">
                            {profile?.photo_url ? <Image src={profile.photo_url} alt={name} fill priority sizes="(max-width: 560px) 100vw, 520px" className="object-cover" /> : <div className="portrait-monogram" aria-hidden="true">{parts.map((part) => part[0]).slice(0, 2).join('')}</div>}
                            <div className="portrait-shade" />
                            <span className="portrait-index" aria-hidden="true">PORTFOLIO / 01</span>
                            <div className="portrait-caption"><span className="text-xs uppercase tracking-[0.2em] text-white/70">Meet the person behind the work</span><p className="mt-2 text-2xl text-white">{name}</p></div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-sm text-text-secondary">
                            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-accent" />{profile?.location || 'Let’s connect'}</span>
                            {!!profile?.years_experience && <span><strong className="text-text-primary">{profile.years_experience}+</strong> years of experience</span>}
                        </div>
                    </motion.div>
                </div>
                <div className="hero-bottom"><span>Curiosity meets purposeful execution.</span><a href="#about" className="inline-flex items-center gap-3 min-h-11">Discover more <ArrowDown size={15} /></a></div>
            </div>
        </section>
    );
}
