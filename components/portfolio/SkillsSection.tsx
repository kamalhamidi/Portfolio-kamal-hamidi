'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Cpu } from 'lucide-react';
import type { Skill } from '@/types';
import { getLevelOpacity } from '@/lib/utils';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

interface SkillsSectionProps {
    skills: Skill[];
}

const levelColors: Record<string, string> = {
    Expert: 'bg-green-500/15 text-green-400 border-green-500/30',
    Advanced: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    Intermediate: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    Beginner: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
};

function SkillRow({ skill, index, inView }: { skill: Skill; index: number; inView: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 + index * 0.05 }}
        >
            <SpotlightCard className="p-4 flex items-center justify-between !rounded-xl">
                <span className="text-sm font-body text-text-primary">{skill.name}</span>
                <div className="flex items-center gap-3">
                    {/* Progress bar */}
                    <div className="w-24 h-1.5 bg-bg-primary rounded-full overflow-hidden hidden sm:block">
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-accent to-[#7b61ff]"
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${getLevelOpacity(skill.level) * 100}%` } : {}}
                            transition={{ delay: 0.5 + index * 0.05, duration: 0.8, ease: 'easeOut' }}
                        />
                    </div>
                    <span
                        className={`px-2 py-0.5 text-[10px] rounded-full border ${levelColors[skill.level] || ''}`}
                    >
                        {skill.level}
                    </span>
                </div>
            </SpotlightCard>
        </motion.div>
    );
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });

    const skillSet = skills.filter((s) => s.category === 'skill');
    const techStack = skills.filter((s) => s.category === 'tech');

    const columns = [
        { title: 'Skills', icon: Layers, items: skillSet },
        { title: 'Tech Stack', icon: Cpu, items: techStack },
    ];

    return (
        <section ref={sectionRef} className="relative py-32 px-6 bg-bg-secondary/50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    label="// Skills & Tech"
                    title={<>Tools of the <em>trade</em></>}
                    ghost="STACK"
                    inView={inView}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {columns.map((col, colIndex) => (
                        <motion.div
                            key={col.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + colIndex * 0.2 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-[#7b61ff]/10 border border-accent/20 flex items-center justify-center">
                                    <col.icon size={20} className="text-accent" />
                                </div>
                                <h3 className="text-xl font-display font-light text-text-primary">
                                    {col.title}
                                </h3>
                                <span className="ml-auto text-xs font-mono text-text-secondary">
                                    {col.items.length} items
                                </span>
                            </div>

                            <div className="space-y-3">
                                {col.items.map((skill, i) => (
                                    <SkillRow key={skill.id} skill={skill} index={i} inView={inView} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {skills.length === 0 && (
                    <p className="text-center text-text-secondary py-12">
                        No skills to display yet.
                    </p>
                )}
            </div>
        </section>
    );
}
