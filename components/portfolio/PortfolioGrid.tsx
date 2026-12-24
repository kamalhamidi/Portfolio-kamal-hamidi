'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import type { Project, ProjectCategory } from '@/types';
import { projectPath } from '@/lib/utils';
import SpotlightCard from './SpotlightCard';

interface PortfolioGridProps {
    projects: Project[];
    categories: ProjectCategory[];
}

export default function PortfolioGrid({ projects, categories }: PortfolioGridProps) {
    const [active, setActive] = useState('all');
    const tabs = categories.filter((c) => projects.some((p) => p.category_id === c.id));
    const visible = active === 'all' ? projects : projects.filter((p) => p.category_id === active);

    if (projects.length === 0) {
        return <p className="py-12 text-center text-text-secondary">No projects have been published yet.</p>;
    }

    return (
        <>
            {tabs.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by section">
                    {[{ id: 'all', name: 'All' }, ...tabs].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            aria-pressed={active === tab.id}
                            onClick={() => setActive(tab.id)}
                            className={`min-h-11 rounded-full border px-4 py-2 text-sm transition-colors ${active === tab.id
                                ? 'border-accent text-accent'
                                : 'border-border text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>
            )}

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visible.map((project) => {
                    const category = categories.find((c) => c.id === project.category_id)?.name;
                    return (
                        <li key={project.id}>
                            <Link href={projectPath(project)} className="group block h-full rounded-[20px]">
                                <SpotlightCard className="flex h-full flex-col">
                                    <div className="relative h-52 shrink-0 overflow-hidden bg-bg-elevated">
                                        {project.image_url ? (
                                            <Image
                                                fill
                                                sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                                                src={project.image_url}
                                                alt=""
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
                                                <span className="font-display text-6xl font-light text-accent">{project.name[0]}</span>
                                            </div>
                                        )}
                                        {category && (
                                            <span className="absolute left-3 top-3 rounded-full border border-border bg-bg-primary px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                                                {category}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <div className="mb-2 flex items-start justify-between gap-2">
                                            <h2 className="text-lg font-medium text-text-primary">
                                                {project.featured && (
                                                    <Star size={14} aria-label="Featured" className="mr-2 inline fill-accent text-accent" />
                                                )}
                                                {project.name}
                                            </h2>
                                            <ArrowUpRight size={16} className="mt-1.5 shrink-0 text-text-secondary transition-colors group-hover:text-accent" />
                                        </div>
                                        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                                            {(project.description || project.long_description || '').replace(/\*\*/g, '')}
                                        </p>
                                        {project.tags?.length > 0 && (
                                            <div className="mt-auto flex flex-wrap gap-1.5">
                                                {project.tags.slice(0, 4).map((tag) => (
                                                    <span key={tag} className="rounded-md border border-border bg-bg-elevated px-2 py-0.5 font-mono text-[10px] text-accent">
                                                        {tag}
                                                    </span>
                                                ))}
                                                {project.tags.length > 4 && (
                                                    <span className="px-1 py-0.5 font-mono text-[10px] text-text-secondary">+{project.tags.length - 4}</span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </SpotlightCard>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
