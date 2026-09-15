'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Linkedin, MessageCircle, Mail, Copy, Check, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { Profile } from '@/types';

interface ContactSectionProps {
    profile: Profile | null;
}

export default function ContactSection({ profile }: ContactSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, margin: '-100px' });
    const [copied, setCopied] = useState(false);
    const [draftOpened, setDraftOpened] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleCopy = async () => {
        if (!profile?.email) return;
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            toast.success('Email copied to clipboard');
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error('Could not copy. You can select the email address or use the Email link.');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!profile?.email) return;
        const body = `${formData.message}\n\nFrom: ${formData.name}\nReply to: ${formData.email}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
        setDraftOpened(true);
    };

    const socialLinks = [
        { icon: Github, url: profile?.github_url, label: 'GitHub' },
        { icon: Linkedin, url: profile?.linkedin_url, label: 'LinkedIn' },
        { icon: MessageCircle, url: profile?.twitter_url ? (profile.twitter_url.startsWith('http') ? profile.twitter_url : `https://wa.me/${profile.twitter_url.replace(/[^0-9]/g, '')}`) : null, label: 'WhatsApp' },
        { icon: Mail, url: profile?.email ? `mailto:${profile.email}` : null, label: 'Email' },
    ].filter((l) => l.url);

    return (
        <section id="contact" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
            {/* Backdrop glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-accent/5 blur-[120px]" />
            </div>

            <div className="relative max-w-4xl mx-auto text-center">
                <motion.p
                    className="section-label justify-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                >
                    // 05 Contact
                </motion.p>

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                    className="mt-6 mb-8"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-light text-text-primary leading-tight">
                        Let&apos;s build something
                    </h2>
                    <h2 className="text-4xl md:text-6xl font-display font-light italic gradient-text-shimmer">
                        remarkable.
                    </h2>
                </motion.div>

                {/* Email */}
                {profile?.email && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="mb-8"
                    >
                        <button
                            onClick={handleCopy}
                            className="inline-flex max-w-full break-all items-center gap-3 text-base md:text-2xl font-body text-text-secondary hover:text-accent transition-colors group link-underline"
                        >
                            {profile.email}
                            {copied ? (
                                <Check size={18} className="text-green-400" />
                            ) : (
                                <Copy size={18} className="shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                            )}
                        </button>
                    </motion.div>
                )}

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-3 mb-16"
                >
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.url!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-text-secondary hover:text-accent hover:border-accent/40 hover:bg-accent/5 hover:-translate-y-0.5 transition-all duration-300"
                            aria-label={link.label}
                        >
                            <link.icon size={16} />
                            {link.label}
                        </a>
                    ))}
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-5 sm:p-8 md:p-10 text-left space-y-5 !transform-none"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                                Name
                            </label>
                            <input
                                autoComplete="name"
                                id="contact-name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="input-field"
                                placeholder="Your name"
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                                Email
                            </label>
                            <input
                                autoComplete="email"
                                id="contact-email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="input-field"
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                            Subject
                        </label>
                        <input
                            id="contact-subject"
                            type="text"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="input-field"
                            placeholder="What's this about?"
                        />
                    </div>

                    <div>
                        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                            Message
                        </label>
                        <textarea
                            id="contact-message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="input-field resize-none"
                            placeholder="Tell me about your project..."
                        />
                    </div>

                    <p className="text-sm text-text-secondary" id="contact-help">This opens a draft in your email app. Review it there, then send.</p>
                    <button type="submit" disabled={!profile?.email} aria-describedby="contact-help" className="btn-primary w-full sm:w-auto disabled:opacity-50">
                        <Send size={16} /> Open email draft
                    </button>
                    {draftOpened && <p role="status" className="text-sm text-accent">Your email draft is ready to open. If no app launched, use the email address above. Your message stays here so you can copy it.</p>}
                    {!profile?.email && <p role="status" className="text-sm text-text-secondary">Email contact is currently unavailable. Please use one of the social links above.</p>}

                </motion.form>
            </div>
        </section>
    );
}
