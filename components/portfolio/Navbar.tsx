'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { Profile } from '@/types';
import { useDialogFocus } from '@/lib/useDialogFocus';

const links = ['About', 'Experience', 'Projects', 'Certifications', 'Skills', 'Tech Stack', 'Contact'];
export default function Navbar({ profile }: { profile: Profile | null }) {
    const onPortfolio = usePathname().startsWith('/portfolio');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');
    const panel = useRef<HTMLDivElement>(null);
    const close = useCallback(() => setOpen(false), []);
    useDialogFocus(open, panel, close);
    useEffect(() => {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-20% 0px -60% 0px' });
        links.forEach(label => { const section = document.getElementById(label.toLowerCase().replace(/ /g, '-')); if (section) observer.observe(section); });
        const desktop = window.matchMedia('(min-width: 1024px)');
        const resize = () => { if (desktop.matches) close(); };
        desktop.addEventListener('change', resize);
        return () => { observer.disconnect(); desktop.removeEventListener('change', resize); };
    }, [close]);
    const name = profile?.full_name || 'Kamal Hamidi';
    return <>
        <header className="site-header">
            <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-5">
                <a href="/#home" aria-label={`${name}, home`} className="brand"><span>{name.split(' ').map(part => part[0]).slice(0, 2).join('')}<span className="text-accent">.</span></span><span className="brand-caption">Portfolio</span></a>
                <div className="hidden lg:flex items-center gap-4">{links.map(label => <a key={label} href={`/#${label.toLowerCase().replace(/ /g, '-')}`} aria-current={active === label.toLowerCase().replace(/ /g, '-') ? 'location' : undefined} className={`nav-link ${active === label.toLowerCase().replace(/ /g, '-') ? 'is-active' : ''}`}>{label}</a>)}<Link href="/portfolio" aria-current={onPortfolio ? 'page' : undefined} className={`nav-link ${onPortfolio ? 'is-active' : ''}`}>Portfolio</Link></div>
                <a href="/#contact" className="hidden lg:inline-flex btn-ghost !px-4 !py-2">Let&apos;s connect <ArrowUpRight size={16} /></a>
                <button onClick={() => setOpen(true)} className="social-icon lg:hidden" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation"><Menu size={22} /></button>
            </nav>
        </header>
        {open && <div ref={panel} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation" className="mobile-navigation">
            <div className="flex items-center justify-between mb-8"><span className="section-label">Explore the portfolio</span><button onClick={close} className="social-icon" aria-label="Close navigation"><X size={22} /></button></div>
            <nav aria-label="Mobile navigation">{links.map((label, index) => <a key={label} href={`/#${label.toLowerCase().replace(/ /g, '-')}`} onClick={close} aria-current={active === label.toLowerCase().replace(/ /g, '-') ? 'location' : undefined} className="mobile-nav-link"><span className="text-xs font-mono text-accent">0{index + 1}</span>{label}<ArrowUpRight className="ml-auto" size={22} /></a>)}<Link href="/portfolio" onClick={close} aria-current={onPortfolio ? 'page' : undefined} className="mobile-nav-link"><span className="text-xs font-mono text-accent">0{links.length + 1}</span>Portfolio<ArrowUpRight className="ml-auto" size={22} /></Link></nav>
            <p className="mt-8 text-sm text-text-secondary">{name}</p>
        </div>}
    </>;
}
