'use client';

import { useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export default function SpotlightCard({ children, className, ...props }: SpotlightCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }, []);

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            className={cn('spotlight-card', className)}
            {...props}
        >
            {children}
        </div>
    );
}
