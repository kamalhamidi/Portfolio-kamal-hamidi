import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Kamal Hamidi',
    description: 'Privacy policy for the portfolio website owned and maintained by Kamal Hamidi.',
};

export default function PrivacyPolicyPage() {
    return (
        <main className="relative overflow-hidden min-h-screen bg-bg-primary text-text-primary">
            <div className="gradient-blob gradient-blob-1" />
            <div className="gradient-blob gradient-blob-2" />

            <section className="relative mx-auto max-w-6xl px-6 py-24 lg:py-32">
                <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
                    <div className="space-y-8">
                        <header className="space-y-5">
                            <a href="/" className="btn-ghost">← Back to portfolio</a>
                            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent">
                                Privacy Policy
                            </div>
                            <h1 className="font-display text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
                                Privacy Policy
                            </h1>
                            <p className="text-sm text-text-secondary sm:text-base">
                                Effective Date: November 21, 2024
                            </p>
                        </header>

                        <div className="rounded-3xl border border-border bg-bg-secondary/70 p-6 sm:p-8 lg:p-10 backdrop-blur-sm space-y-6">
                            <div className="space-y-6 text-sm leading-7 text-text-secondary sm:text-base">
                                <p>
                                    This Privacy Policy applies to the mobile game application (the “Application”) developed and published by HAMIDI Kamal (“Service Provider”, “we”, “our”, or “us”). The Application is provided as a free service and is intended for use “AS IS”.
                                </p>

                                <p>
                                    By downloading or using the Application, you agree to the collection and use of information in accordance with this Privacy Policy.
                                </p>

                                <section id="information-we-collect" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Information We Collect</h2>
                                    <p>
                                        The Application may collect certain information automatically when you use it, including:
                                    </p>
                                    <ul className="list-disc space-y-2 pl-6">
                                        <li>Your device’s Internet Protocol (IP) address</li>
                                        <li>Device type and operating system</li>
                                        <li>App usage statistics and interaction data</li>
                                        <li>Pages or features visited within the Application</li>
                                        <li>Time and date of usage sessions</li>
                                        <li>Time spent using the Application</li>
                                    </ul>
                                    <p>
                                        The Application does not collect precise real-time location information from your mobile device.
                                    </p>
                                    <p>
                                        In some cases, we may request limited personally identifiable information to improve the user experience, provide support, or communicate important updates. Any information collected will only be used as described in this Privacy Policy.
                                    </p>
                                </section>

                                <section id="how-we-use-information" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">How We Use Information</h2>
                                    <p>The information collected may be used to:</p>
                                    <ul className="list-disc space-y-2 pl-6">
                                        <li>Improve the performance and functionality of the Application</li>
                                        <li>Analyze usage trends and user engagement</li>
                                        <li>Fix bugs, prevent fraud, and maintain security</li>
                                        <li>Provide technical support and important notifications</li>
                                        <li>Send updates, announcements, or promotional communications when applicable</li>
                                    </ul>
                                    <p>We only collect information necessary to operate and improve the Application.</p>
                                </section>

                                <section id="third-party-services" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Third-Party Services</h2>
                                    <p>
                                        The Application may use third-party services that collect information in accordance with their own privacy policies. These services help us provide analytics, advertisements, and core functionality.
                                    </p>
                                    <p>Third-party services used by the Application may include:</p>
                                    <ul className="list-disc space-y-2 pl-6">
                                        <li>Google Play Services</li>
                                        <li>AdMob</li>
                                        <li>Unity</li>
                                    </ul>
                                    <p>
                                        These third-party providers may collect anonymized or aggregated data to help improve their services and the Application experience.
                                    </p>
                                </section>

                                <section id="data-sharing" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Data Sharing and Disclosure</h2>
                                    <p>We do not sell your personal information.</p>
                                    <p>However, information may be disclosed in the following situations:</p>
                                    <ul className="list-disc space-y-2 pl-6">
                                        <li>When required by law or legal process</li>
                                        <li>To protect our rights, users, or the security of the Application</li>
                                        <li>To investigate fraud, abuse, or violations of our policies</li>
                                        <li>To trusted service providers who process information on our behalf under confidentiality obligations</li>
                                    </ul>
                                    <p>Any shared information is limited to what is necessary for those purposes.</p>
                                </section>

                                <section id="opt-out-rights" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Opt-Out Rights</h2>
                                    <p>
                                        You may stop all information collection by uninstalling the Application using the standard uninstall process available on your device or app marketplace.
                                    </p>
                                </section>

                                <section id="data-retention" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Data Retention</h2>
                                    <p>
                                        We retain collected data only for as long as necessary to provide and improve the Application, comply with legal obligations, and resolve disputes.
                                    </p>
                                    <p>If you would like your data deleted, you may contact us at:</p>
                                    <p className="text-text-primary">imad.hamidi.maroc@gmail.com</p>
                                    <p>We will respond within a reasonable timeframe.</p>
                                </section>

                                <section id="childrens-privacy" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Children’s Privacy</h2>
                                    <p>The Application is not intended for children under the age of 13.</p>
                                    <p>
                                        We do not knowingly collect personal information from children under 13 years old. If we become aware that such information has been collected, we will delete it immediately.
                                    </p>
                                    <p>
                                        If you are a parent or guardian and believe your child has provided personal information, please contact us so appropriate action can be taken.
                                    </p>
                                </section>

                                <section id="security" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Security</h2>
                                    <p>
                                        We take reasonable administrative, technical, and physical measures to protect your information against unauthorized access, loss, misuse, or disclosure.
                                    </p>
                                    <p>
                                        While no method of electronic storage or transmission is completely secure, we strive to use commercially acceptable safeguards to protect your data.
                                    </p>
                                </section>

                                <section id="policy-changes" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Changes to This Privacy Policy</h2>
                                    <p>
                                        This Privacy Policy may be updated periodically. Any changes will be posted on this page with an updated effective date.
                                    </p>
                                    <p>
                                        Continued use of the Application after changes are posted constitutes acceptance of the revised Privacy Policy.
                                    </p>
                                </section>

                                <section id="your-consent" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Your Consent</h2>
                                    <p>
                                        By using the Application, you consent to the collection and processing of information as described in this Privacy Policy.
                                    </p>
                                </section>

                                <section id="contact-us" className="rounded-2xl border border-border/80 bg-bg-primary/40 p-5 sm:p-6 space-y-3">
                                    <h2 className="text-xl font-medium text-text-primary">Contact Us</h2>
                                    <p>
                                        If you have any questions regarding this Privacy Policy or the Application’s data practices, you may contact:
                                    </p>
                                    <p className="text-text-primary">HAMIDI Kamal</p>
                                    <p>Email: mo.kamal.hamidi@gmail.com</p>
                                </section>

                                <p className="pt-4 text-text-primary">HKamal © 2025</p>
                            </div>
                        </div>
                    </div>

                    <aside className="hidden lg:block">
                        <div className="sticky top-24 rounded-3xl border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm">
                            <p className="text-xs uppercase tracking-[0.2em] text-text-secondary/70">On this page</p>
                            <nav className="mt-4 space-y-3 text-sm text-text-secondary">
                                <a className="block hover:text-text-primary transition-colors" href="#information-we-collect">
                                    Information We Collect
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#how-we-use-information">
                                    How We Use Information
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#third-party-services">
                                    Third-Party Services
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#data-sharing">
                                    Data Sharing and Disclosure
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#opt-out-rights">
                                    Opt-Out Rights
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#data-retention">
                                    Data Retention
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#childrens-privacy">
                                    Children’s Privacy
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#security">
                                    Security
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#policy-changes">
                                    Changes to This Policy
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#your-consent">
                                    Your Consent
                                </a>
                                <a className="block hover:text-text-primary transition-colors" href="#contact-us">
                                    Contact Us
                                </a>
                            </nav>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}