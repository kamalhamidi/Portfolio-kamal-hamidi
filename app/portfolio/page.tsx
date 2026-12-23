import type { Metadata } from 'next';
import Navbar from '@/components/portfolio/Navbar';
import Footer from '@/components/portfolio/Footer';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import { getProfile, getProjectCategories, getProjects } from '@/lib/queries';

export const metadata: Metadata = {
    title: 'Portfolio - Kamal HAMIDI',
    description: 'All projects by Kamal HAMIDI across AI, data, web and games.',
    openGraph: {
        title: 'Portfolio - Kamal HAMIDI',
        description: 'All projects by Kamal HAMIDI across AI, data, web and games.',
        type: 'website',
    },
};

export default async function PortfolioPage() {
    const [profile, projects, categories] = await Promise.all([
        getProfile(),
        getProjects(),
        getProjectCategories(),
    ]);

    return (
        <main id="main-content" className="portfolio-shell" tabIndex={-1}>
            <a href="#all-projects" className="skip-link">Skip to content</a>
            <Navbar profile={profile} />
            <div id="all-projects" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-24 pt-36">
                <h1 className="section-title mb-10">All <em>projects</em></h1>
                <PortfolioGrid projects={projects} categories={categories} />
            </div>
            <Footer profile={profile} />
        </main>
    );
}
