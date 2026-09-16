'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Atom, BrainCircuit, Code2, Container, Database, GitBranch, Github, Layers, Server, Smartphone, Terminal, Ticket, Wrench } from 'lucide-react';
import type { Skill } from '@/types';
import { groupExpertise, TECH_STACK_SUBTITLE } from '@/lib/content/expertise';
import SectionHeading from './SectionHeading';

const categoryIcons = [BrainCircuit, Database, Code2, Server, Smartphone, Wrench, Ticket];
function TechMark({ name }: { name: string }) {
    const Icon = name === 'React' ? Atom : name === 'GitHub' ? Github : name === 'Git' ? GitBranch : name.startsWith('Docker') ? Container : name === 'Linux' ? Terminal : null;
    const marks: Record<string, string> = { JavaScript: 'JS', TypeScript: 'TS', Python: 'Py', 'Next.js': 'N', HTML5: 'H5', CSS3: 'CSS', SQL: 'SQL', PHP: 'php', 'Node.js': 'JS', 'VS Code': '</>', 'C++': 'C++' };
    return <span className="tech-mark" aria-hidden="true">{Icon ? <Icon size={19} /> : marks[name] || name.slice(0, 2)}</span>;
}

export default function TechStackSection({ skills }: { skills: Skill[] }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const groups = groupExpertise(skills, 'tech');
    return <section id="tech-stack" ref={ref} className="relative py-32 px-6" aria-label="Tech Stack">
        <div className="max-w-7xl mx-auto">
            <SectionHeading label="// 06 Technologies" title="Tech Stack" inView={inView} />
            <p className="-mt-5 mb-10 max-w-3xl text-base sm:text-lg leading-relaxed text-text-secondary">{TECH_STACK_SUBTITLE}</p>
            <div className="space-y-5">
                {groups.map((group, index) => {
                    const Icon = categoryIcons[index] || Layers;
                    return <motion.article key={group.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4 }} className="tech-category">
                        <div className="flex items-center lg:items-start gap-3">
                            <Icon size={22} className="shrink-0 text-[var(--accent-2)] mt-0.5" aria-hidden="true" />
                            <h3 className="text-base sm:text-lg font-medium leading-snug">{group.name}</h3>
                        </div>
                        <ul className="flex flex-wrap gap-2.5 min-w-0">
                            {group.items.map(tech => <li key={tech.id} className="tech-chip"><TechMark name={tech.name} /><span className="min-w-0 break-words text-sm">{tech.name}</span></li>)}
                        </ul>
                    </motion.article>;
                })}
            </div>
            {!groups.length && <p className="empty-state">Technologies will appear here as they are added.</p>}
        </div>
    </section>;
}
