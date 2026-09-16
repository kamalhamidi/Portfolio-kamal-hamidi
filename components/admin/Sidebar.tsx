'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    User,
    FolderKanban,
    Briefcase,
    Award,
    Zap,
    Settings,
    LogOut,
    ChevronLeft,
    Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useState, useRef, useCallback, useEffect } from 'react';
import { useDialogFocus } from '@/lib/useDialogFocus';

const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Profile', href: '/admin/profile', icon: User },
    { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
    { label: 'Experience', href: '/admin/experience', icon: Briefcase },
    { label: 'Certifications', href: '/admin/certifications', icon: Award },
    { label: 'Skills & Tech', href: '/admin/skills', icon: Zap },
    { label: 'Settings', href: '/admin/settings', icon: Settings },
];

interface SidebarProps {
    userName?: string | null;
}

export default function Sidebar({ userName }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const sidebar = useRef<HTMLElement>(null);
    const close = useCallback(() => setMobileOpen(false), []);
    useDialogFocus(mobileOpen, sidebar, close);
    useEffect(() => {
        const media = window.matchMedia('(min-width: 768px)');
        const resize = () => { if (media.matches) close(); };
        media.addEventListener('change', resize);
        return () => media.removeEventListener('change', resize);
    }, [close]);
    const compact = collapsed && !mobileOpen;

    const handleLogout = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    return (
        <>
        <div className="fixed top-0 inset-x-0 z-40 h-16 px-4 flex items-center justify-between border-b border-border bg-bg-secondary md:hidden">
            <span className="font-medium">Portfolio <span className="text-accent">/ Admin</span></span>
            <button onClick={() => setMobileOpen(true)} aria-label="Open admin navigation" aria-expanded={mobileOpen} aria-controls="admin-navigation" className="social-icon"><Menu size={20} /></button>
        </div>
        {mobileOpen && <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={close} />}
        <aside
            ref={sidebar}
            id="admin-navigation"
            role={mobileOpen ? 'dialog' : undefined}
            aria-modal={mobileOpen || undefined}
            aria-label="Admin navigation"
            className={cn(
                'fixed left-0 top-0 bottom-0 z-40 flex flex-col border-r border-border bg-bg-secondary transition-all duration-300',
                compact ? 'admin-sidebar-collapsed w-[72px]' : 'w-60',
                mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
                'admin-sidebar'
            )}
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
                {!compact && (
                    <span className="font-display text-lg font-light tracking-wider text-text-primary">
                        Portfolio
                    </span>
                )}
                <button
                    onClick={() => mobileOpen ? close() : setCollapsed(!collapsed)}
                    className="min-h-11 min-w-11 flex items-center justify-center rounded-md hover:bg-bg-elevated text-text-secondary transition-colors"
                    aria-label={mobileOpen ? "Close admin navigation" : compact ? "Expand sidebar" : "Collapse sidebar"}
                >
                    <ChevronLeft
                        size={18}
                        className={cn('transition-transform', compact && 'rotate-180')}
                    />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive =
                        item.href === '/admin'
                            ? pathname === '/admin'
                            : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={close}
                            aria-current={isActive ? "page" : undefined}
                            aria-label={item.label}
                            className={cn(
                                'flex min-h-11 items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                                isActive
                                    ? 'bg-accent/10 text-accent border-l-2 border-accent'
                                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                            )}
                            title={compact ? item.label : undefined}
                        >
                            <item.icon size={18} />
                            {!compact && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="border-t border-border p-3">
                {!compact && userName && (
                    <p className="text-xs text-text-secondary mb-2 truncate px-1">{userName}</p>
                )}
                <button
                    aria-label="Logout"
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    title={compact ? 'Logout' : undefined}
                >
                    <LogOut size={18} />
                    {!compact && <span>Logout</span>}
                </button>
            </div>
        </aside>
        </>
    );
}
