'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, FolderGit2, Users, Sparkles } from 'lucide-react';
import type { Profile, Skill } from '@/types';
import { getLevelOpacity } from '@/lib/utils';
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

function TechMarquee({ skills }: { skills: Skill[] }) {
    const techSkills = skills.filter((s) => s.category === 'tech');
    const names = techSkills.length > 0 ? techSkills.map((s) => s.name) : ['React', 'Next.js', 'TypeScript', 'Node.js'];
    const doubled = [...names, ...names];

    return (
        <div className="overflow-hidden py-6 marquee-mask">
            <div className="marquee-track animate-marquee-left">
                {doubled.map((name, i) => (
                    <span
                        key={`${name}-${i}`}
                        className="flex items-center gap-3 text-sm font-mono text-text-secondary/70 whitespace-nowrap"
                    >
                        <span className="w-1 h-1 rounded-full bg-accent/50" />
                        {name}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function AboutSection({ profile, skills }: AboutSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });

    const stats = [
        { value: profile?.years_experience ?? 0, label: 'Years Experience', icon: Briefcase },
        { value: profile?.projects_count ?? 0, label: 'Projects', icon: FolderGit2 },
        { value: profile?.clients_count ?? 0, label: 'Clients', icon: Users },
        { value: skills.length, label: 'Skills', icon: Sparkles },
    ];

    const skillItems = skills.filter((s) => s.category === 'skill');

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

                        {/* Skill Tags */}
                        {skillItems.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {skillItems.map((skill, i) => (
                                    <motion.span
                                        key={skill.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                                        transition={{ delay: 0.5 + i * 0.04 }}
                                        className="px-3 py-1.5 rounded-full text-xs font-mono glass hover:-translate-y-0.5 transition-transform duration-200"
                                        style={{
                                            borderColor: `rgba(0, 212, 255, ${getLevelOpacity(skill.level)})`,
                                            color: `rgba(0, 212, 255, ${Math.max(getLevelOpacity(skill.level), 0.5)})`,
                                        }}
                                    >
                                        {skill.name} • {skill.level}
                                    </motion.span>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Tech Marquee */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 }}
                    className="mt-20 border-t border-b border-border"
                >
                    <TechMarquee skills={skills} />
                </motion.div>
            </div>
        </section>
    );
}
