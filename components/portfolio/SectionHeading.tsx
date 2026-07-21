'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
    label: string;
    title: React.ReactNode;
    ghost?: string;
    inView: boolean;
    align?: 'left' | 'center';
}

export default function SectionHeading({
    label,
    title,
    ghost,
    inView,
    align = 'left',
}: SectionHeadingProps) {
    const centered = align === 'center';

    return (
        <div className={`relative mb-16 ${centered ? 'text-center' : ''}`}>
            {ghost && <span className="ghost-word" aria-hidden="true">{ghost}</span>}

            <motion.p
                className={`section-label relative z-10 ${centered ? 'justify-center' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
            >
                {label}
            </motion.p>

            <motion.h2
                className="section-title relative z-10 mt-4"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
                {title}
            </motion.h2>
        </div>
    );
}
