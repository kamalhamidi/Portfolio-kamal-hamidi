'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import type { Experience } from '@/types';
import { formatDateRange } from '@/lib/utils';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
}

type FilterType = 'all' | 'experience' | 'formation';

/* Work = cyan, Education = violet */
const typeStyles = {
    experience: {
        label: 'Work',
        node: 'border-accent/50 bg-accent/10 text-accent',
        nodeGlow: 'shadow-[0_0_20px_rgba(0,212,255,0.3)]',
        nodeIdle: 'border-border bg-bg-elevated text-text-secondary group-hover:border-accent/40 group-hover:text-accent',
        cardHover: 'group-hover:border-accent/25',
        org: 'text-accent/80',
        tag: 'bg-accent/[0.07] text-accent/80 border-accent/10',
        badge: 'bg-accent/10 text-accent border-accent/30',
        line: 'from-accent/30',
    },
    formation: {
        label: 'Education',
        node: 'border-[#7b61ff]/60 bg-[#7b61ff]/10 text-[#a08dff]',
        nodeGlow: 'shadow-[0_0_20px_rgba(123,97,255,0.35)]',
        nodeIdle: 'border-border bg-bg-elevated text-text-secondary group-hover:border-[#7b61ff]/50 group-hover:text-[#a08dff]',
        cardHover: 'group-hover:border-[#7b61ff]/30',
        org: 'text-[#a08dff]',
        tag: 'bg-[#7b61ff]/[0.08] text-[#a08dff] border-[#7b61ff]/15',
        badge: 'bg-[#7b61ff]/10 text-[#a08dff] border-[#7b61ff]/35',
        line: 'from-[#7b61ff]/30',
    },
} as const;

export default function ExperienceSection({ experience }: ExperienceSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });
    const [filter, setFilter] = useState<FilterType>('all');

    const filtered =
        filter === 'all'
            ? experience
            : experience.filter((e) => e.type === filter);

    const filters: { label: string; value: FilterType; activeClass: string }[] = [
        { label: 'All', value: 'all', activeClass: 'bg-white/5 border-white/20 text-text-primary' },
        { label: 'Work', value: 'experience', activeClass: 'bg-accent/10 border-accent/30 text-accent' },
        { label: 'Education', value: 'formation', activeClass: 'bg-[#7b61ff]/10 border-[#7b61ff]/40 text-[#a08dff]' },
    ];

    return (
        <section id="experience" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    label="// 02 Experience"
                    title={<>The journey <em>so far</em></>}
                    ghost="JOURNEY"
                    inView={inView}
                />

                {/* Filter Tabs + color legend */}
                <motion.div
                    className="flex flex-wrap items-center justify-between gap-4 mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    <div className="inline-flex gap-1 p-1.5 rounded-full glass">
                        {filters.map((f) => (
                            <button
                                key={f.value}
                                aria-pressed={filter === f.value}
                                onClick={() => setFilter(f.value)}
                                className="relative px-5 py-2 text-sm rounded-full transition-colors"
                            >
                                {filter === f.value && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className={`absolute inset-0 rounded-full border ${f.activeClass}`}
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span
                                    className={`relative z-10 ${filter === f.value
                                            ? f.value === 'experience'
                                                ? 'text-accent'
                                                : f.value === 'formation'
                                                    ? 'text-[#a08dff]'
                                                    : 'text-text-primary'
                                            : 'text-text-secondary'
                                        }`}
                                >
                                    {f.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center gap-5 text-xs font-mono text-text-secondary">
                        <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_rgba(0,212,255,0.6)]" />
                            Work
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#7b61ff] shadow-[0_0_8px_rgba(123,97,255,0.6)]" />
                            Education
                        </span>
                    </div>
                </motion.div>

                {/* Timeline list */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={filter}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {filtered.map((item, index) => {
                            const style = typeStyles[item.type] ?? typeStyles.experience;
                            return (
                                <motion.article
                                    key={item.id}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.25 + index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    className="group relative grid grid-cols-[auto_1fr] md:grid-cols-[170px_auto_1fr] gap-x-3 md:gap-x-8"
                                >
                                    {/* Date — left column on desktop */}
                                    <div className="hidden md:block pt-6 text-right">
                                        <p className="text-sm font-mono text-text-secondary leading-snug">
                                            {formatDateRange(item.start_date, item.end_date, item.is_current)}
                                        </p>
                                        {item.is_current && (
                                            <span className={`inline-block mt-2 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full border ${style.badge}`}>
                                                Current
                                            </span>
                                        )}
                                    </div>

                                    {/* Rail: icon node + connecting line */}
                                    <div className="relative flex flex-col items-center">
                                        <div
                                            className={`relative z-10 mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${item.is_current
                                                    ? `${style.node} ${style.nodeGlow}`
                                                    : style.nodeIdle
                                                }`}
                                        >
                                            {item.type === 'experience' ? (
                                                <Briefcase size={16} />
                                            ) : (
                                                <GraduationCap size={16} />
                                            )}
                                        </div>
                                        {/* Line below node (hidden for last item) */}
                                        {index < filtered.length - 1 && (
                                            <div className={`w-px flex-1 bg-gradient-to-b ${style.line} to-border`} />
                                        )}
                                    </div>

                                    {/* Card */}
                                    <div className="pb-10 min-w-0">
                                        <div className={`rounded-2xl border border-border bg-white/[0.02] p-4 sm:p-6 transition-all duration-300 group-hover:bg-white/[0.04] ${style.cardHover}`}>
                                            {/* Type + date on mobile */}
                                            <p className="md:hidden text-xs font-mono text-text-secondary mb-2">
                                                {formatDateRange(item.start_date, item.end_date, item.is_current)}
                                                {item.is_current && (
                                                    <span className={`ml-2 px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-full border ${style.badge}`}>
                                                        Current
                                                    </span>
                                                )}
                                            </p>

                                            <div className="flex items-start justify-between gap-3">
                                                <h3 className="text-lg font-body font-medium text-text-primary">
                                                    {item.title}
                                                </h3>
                                                <span className={`hidden sm:inline-block shrink-0 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full border ${style.badge}`}>
                                                    {style.label}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm">
                                                {item.organization && (
                                                    <span className={style.org}>{item.organization}</span>
                                                )}
                                                {item.location && (
                                                    <span className="flex items-center gap-1 text-text-secondary text-xs">
                                                        <MapPin size={12} />
                                                        {item.location}
                                                    </span>
                                                )}
                                            </div>

                                            {item.description && (
                                                <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            )}

                                            {item.tags && item.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mt-4">
                                                    {item.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className={`px-2.5 py-1 text-[11px] font-mono rounded-full border ${style.tag}`}
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}

                        {filtered.length === 0 && (
                            <p className="text-center text-text-secondary py-12">
                                No entries to display.
                            </p>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
