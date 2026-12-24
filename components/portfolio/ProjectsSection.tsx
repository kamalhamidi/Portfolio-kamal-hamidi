'use client';

import { useCallback, useRef, useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Star, ArrowUpRight, X } from 'lucide-react';
import type { Project, ProjectCategory } from '@/types';
import { useDialogFocus } from '@/lib/useDialogFocus';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

interface ProjectsSectionProps {
    projects: Project[];
    categories: ProjectCategory[];
}

const INITIAL_COUNT = 6;

export default function ProjectsSection({ projects, categories }: ProjectsSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [showAll, setShowAll] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const dialogRef = useRef<HTMLDivElement>(null);
    const closeProject = useCallback(() => setSelectedProject(null), []);
    useDialogFocus(!!selectedProject, dialogRef, closeProject);

    // Only show tabs for categories that actually have visible projects
    const visibleCategories = useMemo(
        () => categories.filter((c) => projects.some((p) => p.category_id === c.id)),
        [categories, projects]
    );

    const filteredProjects = useMemo(
        () =>
            activeCategory === 'all'
                ? projects
                : projects.filter((p) => p.category_id === activeCategory),
        [projects, activeCategory]
    );

    const featured = activeCategory === 'all' ? projects.find((p) => p.featured) : undefined;
    const rest = filteredProjects.filter((p) => p.id !== featured?.id);
    const visibleProjects = showAll ? rest : rest.slice(0, INITIAL_COUNT);

    const categoryName = (id: string | null) =>
        categories.find((c) => c.id === id)?.name ?? null;

    const selectCategory = (id: string) => {
        setActiveCategory(id);
        setShowAll(false);
    };

    return (
        <>
        <section id="projects" ref={sectionRef} className="relative py-32 px-6 bg-bg-secondary/50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    label="// 03 Projects"
                    title={<>Selected <em>work</em></>}
                    ghost="WORK"
                    inView={inView}
                />

                {/* Category Tabs */}
                {visibleCategories.length > 0 && (
                    <motion.div
                        className="flex flex-wrap gap-2 mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.15 }}
                    >
                        {[{ id: 'all', name: 'All' }, ...visibleCategories].map((cat) => (
                            <button
                                key={cat.id}
                                aria-pressed={activeCategory === cat.id}
                                onClick={() => selectCategory(cat.id)}
                                className="relative min-h-11 px-4 py-2 text-sm rounded-full border border-border transition-colors"
                            >
                                {activeCategory === cat.id && (
                                    <motion.div
                                        layoutId="activeProjectCategory"
                                        className="absolute inset-0 bg-accent/10 border border-accent/30 rounded-full"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span
                                    className={`relative z-10 ${activeCategory === cat.id ? 'text-accent' : 'text-text-secondary'
                                        }`}
                                >
                                    {cat.name}
                                </span>
                            </button>
                        ))}
                    </motion.div>
                )}

                {/* Featured Project (only in "All" view) */}
                {featured && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="mb-16"
                    >
                        <SpotlightCard
                            className="overflow-hidden cursor-pointer"
                            onClick={() => setSelectedProject(featured)}
                            onKeyDown={(event) => {
                                if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                                    event.preventDefault();
                                    setSelectedProject(featured);
                                }
                            }}
                            role="button"
                            tabIndex={0}
                            aria-label={`View full details for ${featured.name}`}
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                {/* Image */}
                                <div className="relative h-64 lg:h-auto overflow-hidden bg-bg-elevated group">
                                    {featured.image_url ? (
                                        <Image
                                            width={1280}
                                            height={800}
                                            sizes="(min-width: 1024px) 640px, 100vw"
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
                                <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center">
                                    <div className="flex flex-wrap items-center gap-3 mb-4">
                                        <span className="flex items-center gap-2">
                                            <Star size={14} className="text-accent fill-accent" />
                                            <span className="text-xs font-mono text-accent uppercase tracking-wider">
                                                Featured Project
                                            </span>
                                        </span>
                                        {categoryName(featured.category_id) && (
                                            <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full bg-[#7b61ff]/10 text-[#a08dff] border border-[#7b61ff]/25">
                                                {categoryName(featured.category_id)}
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-3xl md:text-4xl font-display font-light text-text-primary mb-4">
                                        {featured.name}
                                    </h3>

                                    <p className="text-text-secondary font-body leading-relaxed mb-6">
                                        {featured.description || featured.long_description}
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

                                    <div className="flex flex-wrap gap-3">
                                        {featured.github_url && (
                                            <a
                                                href={featured.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(event) => event.stopPropagation()}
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
                                                onClick={(event) => event.stopPropagation()}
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
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {visibleProjects.map((project, i) => (
                            <motion.div
                                key={project.id}
                                className="h-full"
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.1 + i * 0.07 }}
                            >
                                <SpotlightCard
                                    className="group h-full min-h-[420px] flex flex-col cursor-pointer"
                                    onClick={() => setSelectedProject(project)}
                                    onKeyDown={(event) => {
                                        if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                                            event.preventDefault();
                                            setSelectedProject(project);
                                        }
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`View full details for ${project.name}`}
                                >
                                    {/* Image */}
                                    <div className="relative h-48 shrink-0 overflow-hidden bg-bg-elevated">
                                        {project.image_url ? (
                                            <Image
                                                fill
                                                sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                                                src={project.image_url}
                                                alt={project.name}
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/5 to-[#7b61ff]/5">
                                                <span className="text-4xl font-display font-light text-accent/20">
                                                    {project.name[0]}
                                                </span>
                                            </div>
                                        )}

                                        {/* Category badge */}
                                        {categoryName(project.category_id) && (
                                            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full bg-bg-primary/70 backdrop-blur-md text-accent border border-accent/25">
                                                {categoryName(project.category_id)}
                                            </span>
                                        )}

                                        {/* Hover overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/40 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 z-10">
                                            <div className="flex gap-2">
                                                {project.github_url && (
                                                    <a
                                                        href={project.github_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(event) => event.stopPropagation()}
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
                                                        onClick={(event) => event.stopPropagation()}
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
                                            <h4 className="text-lg font-body font-medium text-text-primary line-clamp-2">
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
                    </motion.div>
                </AnimatePresence>

                {/* Load More */}
                {rest.length > INITIAL_COUNT && !showAll && (
                    <motion.div
                        className="text-center mt-12"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.6 }}
                    >
                        <button onClick={() => setShowAll(true)} className="btn-ghost">
                            Load More Projects
                        </button>
                    </motion.div>
                )}

                <div className="mt-8 text-center">
                    <Link href="/portfolio" className="btn-ghost">
                        View full portfolio <ArrowUpRight size={16} />
                    </Link>
                </div>

                {filteredProjects.length === 0 && (
                    <p className="text-center text-text-secondary py-12">
                        No projects in this category yet.
                    </p>
                )}
            </div>
        </section>

        <AnimatePresence>
            {selectedProject && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setSelectedProject(null);
                    }}
                    role="presentation"
                >
                    <div
                        className="absolute inset-0 bg-bg-primary/90 backdrop-blur-md"
                        onMouseDown={() => setSelectedProject(null)}
                    />

                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-dialog-title"
                        className="relative z-10 w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-accent/20 bg-bg-elevated shadow-[0_24px_100px_rgba(0,0,0,0.65)]"
                        initial={{ opacity: 0, y: 30, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedProject(null)}
                            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-bg-primary/75 text-text-secondary backdrop-blur-md transition-colors hover:border-accent/40 hover:text-accent"
                            aria-label="Close project details"
                        >
                            <X size={18} />
                        </button>

                        {selectedProject.image_url && (
                            <div className="relative h-56 md:h-80 overflow-hidden">
                                <Image
                                    fill
                                    sizes="(min-width: 896px) 896px, 100vw"
                                    src={selectedProject.image_url}
                                    alt={selectedProject.name}
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-bg-elevated via-transparent to-transparent" />
                            </div>
                        )}

                        <div className="p-6 md:p-10">
                            <div className="mb-4 flex flex-wrap items-center gap-2">
                                {selectedProject.featured && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-accent">
                                        <Star size={11} className="fill-accent" />
                                        Featured
                                    </span>
                                )}
                                {categoryName(selectedProject.category_id) && (
                                    <span className="rounded-full border border-[#7b61ff]/25 bg-[#7b61ff]/10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#a08dff]">
                                        {categoryName(selectedProject.category_id)}
                                    </span>
                                )}
                            </div>

                            <h3
                                id="project-dialog-title"
                                className="mb-5 pr-10 text-3xl font-display font-light text-text-primary md:text-5xl"
                            >
                                {selectedProject.name}
                            </h3>

                            <p className="whitespace-pre-line text-base leading-8 text-text-secondary">
                                {selectedProject.long_description ||
                                    selectedProject.description ||
                                    'No detailed description has been added yet.'}
                            </p>

                            {selectedProject.tags?.length > 0 && (
                                <div className="mt-7 flex flex-wrap gap-2">
                                    {selectedProject.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-md border border-accent/10 bg-accent/10 px-2.5 py-1 text-xs font-mono text-accent/80"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {(selectedProject.github_url || selectedProject.live_url) && (
                                <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
                                    {selectedProject.github_url && (
                                        <a
                                            href={selectedProject.github_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-ghost !px-5 !py-2.5"
                                        >
                                            <Github size={16} />
                                            Source Code
                                        </a>
                                    )}
                                    {selectedProject.live_url && (
                                        <a
                                            href={selectedProject.live_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary !px-5 !py-2.5"
                                        >
                                            <ExternalLink size={16} />
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
        </>
    );
}
