'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Atom, BrainCircuit, Code2, Container, Database, GitBranch, Github, Layers, Server, Smartphone, Terminal, Ticket, Wrench } from 'lucide-react';
import type { Skill } from '@/types';
import { groupExpertise, TECH_STACK_SUBTITLE } from '@/lib/content/expertise';
import SectionHeading from './SectionHeading';

const categoryIcons: Record<string, typeof Layers> = { 'AI & Machine Learning': BrainCircuit, 'Data & Databases': Database, Frontend: Code2, Backend: Server, Mobile: Smartphone, 'DevOps & Tools': Wrench, 'Event Technology': Ticket };
const markColors: Record<string, string> = { React: '#83d9ed', JavaScript: '#f1d95c', TypeScript: '#79b8ee', Python: '#e7cf7e', Git: '#eea48e', GitHub: '#d4dbea', Docker: '#7dc8f0', 'Docker Compose': '#7dc8f0', HTML5: '#efa38b', CSS3: '#90b9f1', PHP: '#b9b4ef', 'Node.js': '#a6cf91', 'Next.js': '#d4dbea' };
function TechMark({ name }: { name: string }) {
    const Icon = name === 'React' ? Atom : name === 'GitHub' ? Github : name === 'Git' ? GitBranch : name.startsWith('Docker') ? Container : name === 'Linux' ? Terminal : null;
    const marks: Record<string, string> = { JavaScript: 'JS', TypeScript: 'TS', Python: 'Py', 'Next.js': 'N', HTML5: 'H5', CSS3: 'CSS', SQL: 'SQL', PHP: 'php', 'Node.js': 'JS', 'VS Code': '</>', 'C++': 'C++' };
    return <span className="tech-mark" style={{ color: markColors[name] || 'var(--accent-2)' }} aria-hidden="true">{Icon ? <Icon size={19} /> : marks[name] || name.slice(0, 2)}</span>;
}

export default function TechStackSection({ skills }: { skills: Skill[] }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const groups = groupExpertise(skills, 'tech');
    return <section id="tech-stack" ref={ref} className="relative py-32 px-6" aria-label="Tech Stack">
        <div className="max-w-7xl mx-auto">
            <div className="expertise-intro">
                <div><SectionHeading label="// 06 Technologies" title="Tech Stack" inView={inView} />
                    <p className="expertise-subtitle">{TECH_STACK_SUBTITLE}</p></div>
                <div className="expertise-summary expertise-summary-tech"><strong>{groups.reduce((total, group) => total + group.items.length, 0)}</strong><span>technologies<br />in {groups.length} categories</span></div>
            </div>
            <div className="tech-category-grid">
                {groups.map((group, index) => {
                    const Icon = categoryIcons[group.name] || Layers;
                    return <motion.article key={group.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4 }} className="tech-category">
                        <div className="expertise-card-heading">
                            <span className="expertise-category-icon" aria-hidden="true"><Icon size={22} /></span>
                            <div className="min-w-0"><p className="expertise-eyebrow">{group.items.length} technologies</p><h3>{group.name}</h3></div>
                            <span className="expertise-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <ul className="tech-chip-list">
                            {group.items.map(tech => <li key={tech.id} className="tech-chip"><TechMark name={tech.name} /><span className="min-w-0 break-words text-sm">{tech.name}</span></li>)}
                        </ul>
                    </motion.article>;
                })}
            </div>
            {!groups.length && <p className="empty-state">Technologies will appear here as they are added.</p>}
        </div>
    </section>;
}
