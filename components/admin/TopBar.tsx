'use client';

import { ExternalLink } from 'lucide-react';

interface TopBarProps {
    title: string;
    breadcrumb?: string;
    action?: React.ReactNode;
}

export default function TopBar({ title, breadcrumb, action }: TopBarProps) {
    return (
        <header className="min-h-20 flex flex-wrap gap-3 items-center justify-between px-4 sm:px-6 py-4 border-b border-border bg-bg-secondary/50">
            <div>
                {breadcrumb && (
                    <p className="text-xs text-text-secondary font-mono mb-0.5">{breadcrumb}</p>
                )}
                <h1 className="text-lg font-body font-medium text-text-primary">{title}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {action}
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 px-3 py-1.5 text-xs text-text-secondary hover:text-accent border border-border rounded-lg hover:border-accent/30 transition-all"
                >
                    <ExternalLink size={12} />
                    View Site
                </a>
            </div>
        </header>
    );
}
