'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ArrowUpRight, Calendar } from 'lucide-react';
import type { Certification } from '@/types';
import { formatDate } from '@/lib/utils';
import SectionHeading from './SectionHeading';

export default function CertificationsSection({ certifications }: { certifications: Certification[] }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    return (
        <section id="certifications" ref={ref} className="relative py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <SectionHeading label="// 04 Certifications" title={<>Always learning. <em>Always growing.</em></>} inView={inView} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {certifications.map((cert) => <motion.article key={cert.id} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="credential-card">
                        <div className="flex items-start justify-between gap-4"><span className="credential-icon"><Award size={24} /></span>{cert.issue_date && <span className="flex items-center gap-2 text-xs text-text-secondary"><Calendar size={13} />{formatDate(cert.issue_date)}</span>}</div>
                        <h3 className="mt-6 text-lg font-medium leading-snug">{cert.name}</h3>
                        {cert.issuer && <p className="text-sm text-accent mt-2">{cert.issuer}</p>}
                        <div className="mt-6 pt-4 border-t border-border text-xs text-text-secondary space-y-2">
                            {cert.credential_id && <p className="break-all"><span className="text-text-primary">Credential ID: </span>{cert.credential_id}</p>}
                            {cert.expiry_date && <p>Expires {formatDate(cert.expiry_date)}</p>}
                            {cert.verify_url && <a href={cert.verify_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between min-h-11 text-sm text-text-primary hover:text-accent" aria-label={`Verify ${cert.name}`}>View credential <ArrowUpRight size={17} /></a>}
                        </div>
                    </motion.article>)}
                </div>
                {!certifications.length && <p className="empty-state">Certifications will appear here as they are added.</p>}
            </div>
        </section>
    );
}
