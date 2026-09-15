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

const LEVEL_META: Record<
    string,
    { label: string; dots: number; color: string; ring: string; badge: string }
> = {
    Expert: {
        label: 'Expert',
        dots: 4,
        color: '#22c55e',
        ring: 'stroke-green-400',
        badge: 'bg-green-500/15 text-green-400 border-green-500/30',
    },
    Advanced: {
        label: 'Advanced',
        dots: 3,
        color: '#00d4ff',
        ring: 'stroke-accent',
        badge: 'bg-accent/15 text-accent border-accent/30',
    },
    Intermediate: {
        label: 'Intermediate',
        dots: 2,
        color: '#facc15',
        ring: 'stroke-yellow-400',
        badge: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    },
    Beginner: {
        label: 'Beginner',
        dots: 1,
        color: '#8e8eb2',
        ring: 'stroke-text-secondary',
        badge: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
    },
};

function CircularProgress({
    level,
    inView,
    delay,
}: {
    level: string;
    inView: boolean;
    delay: number;
}) {
    const meta = LEVEL_META[level] ?? LEVEL_META.Beginner;
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const progress = getLevelOpacity(level);

    return (
        <div className="relative h-16 w-16 shrink-0">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="4"
                />
                <motion.circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke={meta.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={
                        inView
                            ? { strokeDashoffset: circumference * (1 - progress) }
                            : { strokeDashoffset: circumference }
                    }
                    transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ filter: `drop-shadow(0 0 6px ${meta.color}66)` }}
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono text-text-primary">
                {Math.round(progress * 100)}%
            </span>
        </div>
    );
}

function LevelDots({ level }: { level: string }) {
    const filled = LEVEL_META[level]?.dots ?? 1;
    const color = LEVEL_META[level]?.color ?? '#8e8eb2';

    return (
        <div className="flex items-center gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((dot) => (
                <span
                    key={dot}
                    className="h-1.5 w-1.5 rounded-full transition-colors"
                    style={{
                        backgroundColor: dot <= filled ? color : 'rgba(255,255,255,0.1)',
                        boxShadow: dot <= filled ? `0 0 8px ${color}88` : 'none',
                    }}
                />
            ))}
        </div>
    );
}

function SkillCard({ skill, index, inView }: { skill: Skill; index: number; inView: boolean }) {
    const meta = LEVEL_META[skill.level] ?? LEVEL_META.Beginner;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <SpotlightCard className="flex h-full items-center gap-4 p-5 !rounded-2xl">
                <CircularProgress level={skill.level} inView={inView} delay={0.35 + index * 0.06} />
                <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                        <h4 className="break-words text-base font-body font-medium text-text-primary">
                            {skill.name}
                        </h4>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] ${meta.badge}`}>
                            {meta.label}
                        </span>
                    </div>
                    <LevelDots level={skill.level} />
                </div>
            </SpotlightCard>
        </motion.div>
    );
}

function TechPill({ skill, index, inView }: { skill: Skill; index: number; inView: boolean }) {
    const meta = LEVEL_META[skill.level] ?? LEVEL_META.Beginner;
    const glow = getLevelOpacity(skill.level);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.25 + index * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="group relative"
        >
            <div
                className="relative flex items-center gap-2.5 rounded-2xl border border-border bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
                style={{
                    boxShadow: `0 0 0 rgba(0,0,0,0)`,
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 8px 28px ${meta.color}22`;
                    e.currentTarget.style.borderColor = `${meta.color}55`;
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0 rgba(0,0,0,0)';
                    e.currentTarget.style.borderColor = '';
                }}
            >
                {/* Level indicator blob */}
                <span
                    className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                        borderColor: `${meta.color}40`,
                        background: `linear-gradient(135deg, ${meta.color}22, transparent)`,
                    }}
                >
                    <span
                        className="h-2 w-2 rounded-full"
                        style={{
                            backgroundColor: meta.color,
                            boxShadow: `0 0 ${6 + glow * 10}px ${meta.color}`,
                        }}
                    />
                </span>

                <div className="min-w-0">
                    <p className="break-words text-sm font-body text-text-primary">{skill.name}</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider" style={{ color: meta.color }}>
                        {meta.label}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });

    const skillSet = skills.filter((s) => s.category === 'skill');
    const techStack = skills.filter((s) => s.category === 'tech');

    return (
        <section id="skills" ref={sectionRef} className="relative overflow-hidden bg-bg-secondary/50 py-32 px-6">
            {/* Soft ambient glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/5 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">
                <SectionHeading
                    label="// Skills & Tech"
                    title={<>Tools of the <em>trade</em></>}
                    ghost="STACK"
                    inView={inView}
                />

                {/* Level legend */}
                <motion.div
                    className="mb-14 flex flex-wrap items-center gap-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.15 }}
                >
                    <span className="mr-1 text-xs font-mono uppercase tracking-wider text-text-secondary">
                        Proficiency
                    </span>
                    {Object.values(LEVEL_META).map((level) => (
                        <span
                            key={level.label}
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-[11px] text-text-secondary"
                        >
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{
                                    backgroundColor: level.color,
                                    boxShadow: `0 0 8px ${level.color}88`,
                                }}
                            />
                            {level.label}
                        </span>
                    ))}
                </motion.div>

                <div className="space-y-16">
                    {/* Skills */}
                    {skillSet.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-gradient-to-br from-accent/20 to-[#7b61ff]/10">
                                    <Layers size={18} className="text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-light text-text-primary">Skills</h3>
                                    <p className="text-xs text-text-secondary">Core capabilities & expertise</p>
                                </div>
                                <span className="ml-auto rounded-full border border-border px-2.5 py-1 text-[10px] font-mono text-text-secondary">
                                    {skillSet.length}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {skillSet.map((skill, i) => (
                                    <SkillCard key={skill.id} skill={skill} index={i} inView={inView} />
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Tech Stack */}
                    {techStack.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.35 }}
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7b61ff]/25 bg-gradient-to-br from-[#7b61ff]/20 to-accent/10">
                                    <Cpu size={18} className="text-[#a08dff]" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-light text-text-primary">Tech Stack</h3>
                                    <p className="text-xs text-text-secondary">Tools, frameworks & platforms</p>
                                </div>
                                <span className="ml-auto rounded-full border border-border px-2.5 py-1 text-[10px] font-mono text-text-secondary">
                                    {techStack.length}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {techStack.map((tech, i) => (
                                    <TechPill key={tech.id} skill={tech} index={i} inView={inView} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>

                {skills.length === 0 && (
                    <p className="py-12 text-center text-text-secondary">
                        No skills to display yet.
                    </p>
                )}
            </div>
        </section>
    );
}
