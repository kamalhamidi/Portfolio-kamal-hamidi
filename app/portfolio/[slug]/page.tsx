import { cache } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import Navbar from '@/components/portfolio/Navbar';
import Footer from '@/components/portfolio/Footer';
import RichText from '@/components/portfolio/RichText';
import { getProfile, getProjectCategories, getProjects } from '@/lib/queries';
import { projectPath } from '@/lib/utils';

interface ProjectPageProps {
    params: { slug: string };
}

const loadProjects = cache(() => getProjects());

/** The slug ends with the start of the project ID, so links survive a rename. */
async function findProject(slug: string) {
    const projects = await loadProjects();
    const index = projects.findIndex((p) => p.id.slice(0, 8) === slug.slice(-8));
    return { projects, index, project: projects[index] };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { project } = await findProject(params.slug);
    if (!project) return { title: 'Project not found - Kamal HAMIDI' };
    const title = `${project.name} - Kamal HAMIDI`;
    const description = (project.description || project.long_description || '').replace(/\*\*/g, '').slice(0, 200) || undefined;
    return {
        title,
        description,
        openGraph: { title, description, type: 'article', images: project.image_url ? [project.image_url] : undefined },
    };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { projects, index, project } = await findProject(params.slug);
    if (!project) notFound();
    if (projectPath(project) !== `/portfolio/${params.slug}`) redirect(projectPath(project));

    const [profile, categories] = await Promise.all([getProfile(), getProjectCategories()]);
    const category = categories.find((c) => c.id === project.category_id)?.name;
    const summary = project.description?.trim();
    const details = project.long_description?.trim();
    const previous = projects[index - 1];
    const next = projects[index + 1];

    return (
        <main id="main-content" className="portfolio-shell" tabIndex={-1}>
            <a href="#project" className="skip-link">Skip to content</a>
            <Navbar profile={profile} />
            <article id="project" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-20 pt-28">
                <Link href="/portfolio" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent">
                    <ArrowLeft size={16} /> All projects
                </Link>

                <header className="mb-10 max-w-4xl">
                    <h1 className="section-title">{project.name}</h1>
                    {summary && summary !== details && (
                        <div className="mt-6 text-lg"><RichText text={summary} /></div>
                    )}
                </header>

                {project.image_url && (
                    <div className="mb-12 flex justify-center overflow-hidden rounded-[20px] border border-border bg-bg-secondary">
                        <Image
                            src={project.image_url}
                            alt={project.name}
                            width={1104}
                            height={640}
                            priority
                            sizes="(min-width: 1152px) 1104px, 100vw"
                            className="max-h-[640px] w-auto object-contain"
                        />
                    </div>
                )}

                <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
                    <RichText text={details || (summary ? '' : 'Details for this project are coming soon.')} />

                    <aside className="space-y-8 lg:border-l lg:border-border lg:pl-8">
                        {category && (
                            <div>
                                <h2 className="mb-2 text-sm text-text-secondary">Section</h2>
                                <p className="text-text-primary">{category}</p>
                            </div>
                        )}
                        {project.tags?.length > 0 && (
                            <div>
                                <h2 className="mb-3 text-sm text-text-secondary">Tags</h2>
                                <ul className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <li key={tag} className="rounded-md border border-border bg-bg-elevated px-2.5 py-1 font-mono text-xs text-accent">{tag}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {(project.live_url || project.github_url) && (
                            <div className="flex flex-col gap-3">
                                {project.live_url && (
                                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                        <ExternalLink size={16} /> Live demo
                                    </a>
                                )}
                                {project.github_url && (
                                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                                        <Github size={16} /> Source code
                                    </a>
                                )}
                            </div>
                        )}
                    </aside>
                </div>

                {(previous || next) && (
                    <nav aria-label="More projects" className="mt-20 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
                        {previous && (
                            <Link href={projectPath(previous)} className="group">
                                <span className="flex items-center gap-2 text-sm text-text-secondary"><ArrowLeft size={14} /> Previous</span>
                                <span className="mt-1 block text-text-primary transition-colors group-hover:text-accent">{previous.name}</span>
                            </Link>
                        )}
                        {next && (
                            <Link href={projectPath(next)} className="group sm:col-start-2 sm:text-right">
                                <span className="flex items-center gap-2 text-sm text-text-secondary sm:justify-end">Next <ArrowRight size={14} /></span>
                                <span className="mt-1 block text-text-primary transition-colors group-hover:text-accent">{next.name}</span>
                            </Link>
                        )}
                    </nav>
                )}
            </article>
            <Footer profile={profile} />
        </main>
    );
}
