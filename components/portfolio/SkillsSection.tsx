'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Code2, ServerCog, Ticket, Users, Layers } from 'lucide-react';
import type { Skill } from '@/types';
import { groupExpertise, SKILLS_SUBTITLE } from '@/lib/content/expertise';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const icons: Record<string, typeof Layers> = { 'AI & Data Science': BrainCircuit, 'Software Engineering': Code2, 'DevOps & Technical Support': ServerCog, 'Event Technology & Operations': Ticket, 'Professional Skills': Users };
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
            <div className="expertise-intro">
                <div><SectionHeading label="// 05 Capabilities" title="Skills" inView={inView} />
                    <p className="expertise-subtitle">{SKILLS_SUBTITLE}</p></div>
                <div className="expertise-summary"><strong>{groups.reduce((total, group) => total + group.items.length, 0)}</strong><span>capabilities<br />across {groups.length} disciplines</span></div>
            </div>
            <div className="capability-grid">
                {groups.map((group, index) => {
                    const Icon = icons[group.name] || Layers;
                    return <motion.div className={index === 0 ? "capability-featured" : "min-w-0"} key={group.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4 }}>
                        <SpotlightCard className="capability-card !transform-none">
                            <div className="expertise-card-heading">
                                <span className="expertise-category-icon" aria-hidden="true"><Icon size={22} /></span>
                                <div className="min-w-0"><p className="expertise-eyebrow">{index === 0 ? 'Core expertise' : 'Capabilities'}</p><h3>{group.name}</h3></div>
                                <span className="expertise-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                            </div>
                            <ul className="capability-list">
                                {group.items.map(skill => <li key={skill.id} className="capability-row">
                                    <span className="capability-name">{skill.name}</span>
                                    <span className={`capability-level shrink-0 rounded-full border px-2.5 py-1 text-xs ${levels[skill.level || 'Fundamentals']}`}>{skill.level || 'Fundamentals'}</span>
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
