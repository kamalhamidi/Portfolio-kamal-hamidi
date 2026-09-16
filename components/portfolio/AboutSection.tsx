'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, FolderGit2, Users, Sparkles } from 'lucide-react';
import type { Profile, Skill } from '@/types';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

interface AboutSectionProps {
    profile: Profile | null;
    skills: Skill[];
}

function AnimatedCounter({ value }: { value: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const end = value;
        const duration = 2000;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [inView, value]);

    return (
        <span ref={ref} className="text-4xl md:text-5xl font-display font-light gradient-text">
            {count}+
        </span>
    );
}

export default function AboutSection({ profile, skills }: AboutSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });

    const stats = [
        { value: profile?.years_experience ?? 0, label: 'Years Experience', icon: Briefcase },
        { value: profile?.projects_count ?? 0, label: 'Projects', icon: FolderGit2 },
        { value: profile?.clients_count ?? 0, label: 'Clients', icon: Users },
        { value: skills.filter(skill => skill.category === 'skill').length, label: 'Skills', icon: Sparkles },
    ];


    return (
        <section id="about" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    label="// 01 About"
                    title={<>Turning ideas into <em>impact</em></>}
                    ghost="ABOUT"
                    inView={inView}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="grid grid-cols-2 gap-5">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                >
                                    <SpotlightCard className="p-6 text-center h-full">
                                        <stat.icon size={18} className="mx-auto mb-3 text-accent/70" />
                                        <AnimatedCounter value={stat.value} />
                                        <span className="block text-sm text-text-secondary font-body mt-2">
                                            {stat.label}
                                        </span>
                                    </SpotlightCard>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Bio + Skills */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-8"
                    >
                        <div className="relative pl-6 border-l-2 border-accent/30">
                            <p className="text-text-secondary font-body text-lg leading-relaxed">
                                {profile?.bio || 'A passionate developer crafting exceptional digital experiences.'}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a href="#skills" className="btn-ghost">Explore skills</a>
                            <a href="#tech-stack" className="btn-ghost">Explore tech stack</a>
                        </div>
                    </motion.div>
                </div>


            </div>
        </section>
    );
}
