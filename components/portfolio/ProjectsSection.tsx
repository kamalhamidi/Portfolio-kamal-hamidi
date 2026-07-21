'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Star, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });
    const [showAll, setShowAll] = useState(false);

    const featured = projects.find((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);
    const visibleProjects = showAll ? rest : rest.slice(0, 6);

    return (
        <section id="projects" ref={sectionRef} className="relative py-32 px-6 bg-bg-secondary/50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    label="// 03 Projects"
                    title={<>Selected <em>work</em></>}
                    ghost="WORK"
                    inView={inView}
                />

                {/* Featured Project */}
                {featured && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="mb-16"
                    >
                        <SpotlightCard className="overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                {/* Image */}
                                <div className="relative h-64 lg:h-auto overflow-hidden bg-bg-elevated group">
                                    {featured.image_url ? (
                                        <img
                                            src={featured.image_url}
                                            alt={featured.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/5 to-[#7b61ff]/5">
                                            <span className="text-6xl font-display font-light text-accent/20">
                                                {featured.name[0]}
                                            </span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-primary/20 hidden lg:block" />
                                </div>

                                {/* Content */}
                                <div className="p-8 lg:p-12 flex flex-col justify-center">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Star size={14} className="text-accent fill-accent" />
                                        <span className="text-xs font-mono text-accent uppercase tracking-wider">
                                            Featured Project
                                        </span>
                                    </div>

                                    <h3 className="text-3xl md:text-4xl font-display font-light text-text-primary mb-4">
                                        {featured.name}
                                    </h3>

                                    <p className="text-text-secondary font-body leading-relaxed mb-6">
                                        {featured.long_description || featured.description}
                                    </p>

                                    {featured.tags && featured.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {featured.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent/10 text-accent/80 border border-accent/10"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex gap-3">
                                        {featured.github_url && (
                                            <a
                                                href={featured.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-ghost !py-2.5 !px-5"
                                            >
                                                <Github size={16} />
                                                Source
                                            </a>
                                        )}
                                        {featured.live_url && (
                                            <a
                                                href={featured.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary !py-2.5 !px-5"
                                            >
                                                <ExternalLink size={16} />
                                                Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.div>
                )}

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleProjects.map((project, i) => (
                        <motion.div
                            key={project.id}
                            className="h-full"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 + i * 0.1 }}
                        >
                            <SpotlightCard className="group h-full min-h-[420px] flex flex-col">
                                {/* Image */}
                                <div className="relative h-48 shrink-0 overflow-hidden bg-bg-elevated">
                                    {project.image_url ? (
                                        <img
                                            src={project.image_url}
                                            alt={project.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/5 to-[#7b61ff]/5">
                                            <span className="text-4xl font-display font-light text-accent/20">
                                                {project.name[0]}
                                            </span>
                                        </div>
                                    )}

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 z-10">
                                        <div className="flex gap-2">
                                            {project.github_url && (
                                                <a
                                                    href={project.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2.5 rounded-full glass text-text-primary hover:text-accent hover:scale-110 transition-all"
                                                    aria-label={`View ${project.name} source code`}
                                                >
                                                    <Github size={18} />
                                                </a>
                                            )}
                                            {project.live_url && (
                                                <a
                                                    href={project.live_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2.5 rounded-full glass text-text-primary hover:text-accent hover:scale-110 transition-all"
                                                    aria-label={`View ${project.name} live demo`}
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 flex-1 flex flex-col overflow-hidden">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h4 className="text-lg font-body font-medium text-text-primary line-clamp-1">
                                            {project.name}
                                        </h4>
                                        <ArrowUpRight
                                            size={16}
                                            className="shrink-0 mt-1 text-text-secondary/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                                        />
                                    </div>
                                    <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
                                        {project.description}
                                    </p>
                                    {project.tags && project.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mt-auto">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-accent/10 text-accent/70 border border-accent/10"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>

                {/* Load More */}
                {rest.length > 6 && !showAll && (
                    <motion.div
                        className="text-center mt-12"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 }}
                    >
                        <button onClick={() => setShowAll(true)} className="btn-ghost">
                            Load More Projects
                        </button>
                    </motion.div>
                )}

                {projects.length === 0 && (
                    <p className="text-center text-text-secondary py-12">
                        No projects to display yet.
                    </p>
                )}
            </div>
        </section>
    );
}
