import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Kamal Hamidi',
    description: 'Privacy policy for the portfolio website owned and maintained by Kamal Hamidi.',
};

export default function PrivacyPolicyPage() {
    const lastUpdated = 'May 21, 2026';

    return (
        <main className="min-h-screen bg-bg-primary text-text-primary">
            <section className="relative mx-auto max-w-4xl px-6 py-24 lg:py-32">
                <div className="mb-8 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent">
                    Privacy Policy
                </div>

                <h1 className="font-display text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
                    Privacy Policy
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
                    This Privacy Policy explains how this website collects, uses, and protects information when you visit or interact with the portfolio owned by Kamal Hamidi.
                </p>

                <p className="mt-3 text-sm text-text-secondary/80">
                    Last updated: {lastUpdated}
                </p>

                <div className="mt-12 space-y-8">
                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">1. Information Collected</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            The website may collect information you voluntarily provide through contact forms, such as your name, email address, subject, and message. Basic technical information like browser type, device type, and pages visited may also be collected automatically for analytics and security purposes.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">2. How Information Is Used</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            Information is used to respond to inquiries, improve the website, maintain security, and understand how visitors interact with the portfolio. Personal information is not sold or shared for marketing purposes.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">3. Cookies and Analytics</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            The website may use cookies or similar technologies to improve performance and analyze traffic. If analytics tools are enabled, they are used only to understand site usage and enhance user experience.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">4. Data Security</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            Reasonable technical and organizational measures are used to protect data against unauthorized access, disclosure, alteration, or destruction. However, no online transmission or storage method can be guaranteed to be completely secure.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">5. Third-Party Services</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            This portfolio may rely on third-party services such as hosting, analytics, or form delivery. Those services may process information according to their own privacy policies.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                        <h2 className="text-xl font-medium text-text-primary">6. Contact</h2>
                        <p className="mt-3 leading-7 text-text-secondary">
                            If you have questions about this Privacy Policy, please contact Kamal Hamidi through the contact details provided on the portfolio website.
                        </p>
                    </section>
                </div>
            </section>
        </main>
    );
}