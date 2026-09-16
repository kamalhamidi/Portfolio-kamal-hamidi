'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Code2, ServerCog, Ticket, Users, Layers } from 'lucide-react';
import type { Skill } from '@/types';
import { groupExpertise, SKILLS_SUBTITLE } from '@/lib/content/expertise';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const icons = [BrainCircuit, Code2, ServerCog, Ticket, Users];
const levels: Record<string, string> = {
    Advanced: 'text-accent border-accent/20 bg-accent/10',
    Intermediate: 'text-amber-300 border-amber-300/20 bg-amber-300/5',
    Fundamentals: 'text-text-secondary border-border bg-bg-elevated',
    Beginner: 'text-text-secondary border-border bg-bg-elevated',
    Expert: 'text-green-400 border-green-400/20 bg-green-400/5',
};

export default function SkillsSection({ skills }: { skills: Skill[] }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const groups = groupExpertise(skills, 'skill');
    return <section id="skills" ref={ref} className="relative py-32 px-6 bg-bg-secondary/50" aria-label="Skills">
        <div className="max-w-7xl mx-auto">
            <SectionHeading label="// 05 Capabilities" title="Skills" inView={inView} />
            <p className="-mt-5 mb-10 max-w-2xl text-base sm:text-lg leading-relaxed text-text-secondary">{SKILLS_SUBTITLE}</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-start">
                {groups.map((group, index) => {
                    const Icon = icons[index] || Layers;
                    return <motion.div key={group.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4 }}>
                        <SpotlightCard className="p-5 sm:p-7 !transform-none">
                            <div className="flex items-center gap-3 mb-5">
                                <span className="credential-icon shrink-0" aria-hidden="true"><Icon size={21} /></span>
                                <h3 className="text-lg sm:text-xl font-medium leading-snug">{group.name}</h3>
                            </div>
                            <ul className="divide-y divide-border">
                                {group.items.map(skill => <li key={skill.id} className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-x-4 gap-y-2 py-3.5">
                                    <span className="text-sm sm:text-base leading-relaxed min-w-0 break-words">{skill.name}</span>
                                    <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs ${levels[skill.level || 'Fundamentals']}`}>{skill.level || 'Fundamentals'}</span>
                                </li>)}
                            </ul>
                        </SpotlightCard>
                    </motion.div>;
                })}
            </div>
            {!groups.length && <p className="empty-state">Skills will appear here as they are added.</p>}
        </div>
    </section>;
}
