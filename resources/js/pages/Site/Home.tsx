import { Head, Link } from '@inertiajs/react';
import Faq from '../../components/Faq';
import PlanCards, { type PlanCard } from '../../components/PlanCards';
import { ChatMockup, PipelineMockup, StatChip } from '../../components/ProductMockup';
import Reveal from '../../components/Reveal';
import SiteLayout from '../../components/SiteLayout';

const ICONS: Record<string, string> = {
    pipeline: 'M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z',
    bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
    chat: 'M4 5h16v11H8l-4 4z',
    bell: 'M12 3a6 6 0 00-6 6v4l-2 3h16l-2-3V9a6 6 0 00-6-6zM10 19a2 2 0 004 0',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
};

function Icon({ name }: { name: string }) {
    return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={ICONS[name]} />
        </svg>
    );
}

const FEATURES: [string, string, string, string][] = [
    ['pipeline', 'Visual sales pipeline', 'Drag leads through stages you define. See value and ownership at a glance.', 'from-indigo-500 to-violet-500'],
    ['bolt', 'Instant lead capture', 'Facebook and Instagram Lead Ads flow in within seconds, duplicates flagged.', 'from-fuchsia-500 to-pink-500'],
    ['chat', 'Shared WhatsApp inbox', 'Reply from one inbox, link chats to leads and use approved templates.', 'from-emerald-500 to-teal-500'],
    ['bell', 'Never miss a follow-up', 'Tasks, due dates and a daily e-mail reminder keep every deal moving.', 'from-amber-500 to-orange-500'],
    ['shield', 'Private by design', 'Each company has its own isolated workspace, roles and audit log.', 'from-sky-500 to-blue-500'],
    ['chart', 'Reports that matter', 'Conversion, source performance and team activity without a spreadsheet.', 'from-rose-500 to-red-500'],
];

const STEPS = [
    ['1', 'Create your workspace', 'Sign up in a minute. Invite your team and set your pipeline stages.'],
    ['2', 'Connect Facebook & WhatsApp', 'Link your Page and WhatsApp number securely from the integrations screen.'],
    ['3', 'Close more deals', 'Leads arrive, conversations are linked and follow-ups are never forgotten.'],
];

// Placeholder quotes: replace with real customer testimonials before launch.
const QUOTES = [
    ['We stopped losing ad leads in spreadsheets. Everything lands in one place now.', 'Customer name', 'Role, Company'],
    ['The WhatsApp inbox alone saved our team hours every day.', 'Customer name', 'Role, Company'],
    ['Setup took an afternoon, and the whole sales team was using it the next morning.', 'Customer name', 'Role, Company'],
];

const BRANDS = ['Meta Lead Ads', 'WhatsApp Cloud API', 'Instagram Leads', 'CSV Import', 'Daily Reminders', 'Role-based Access'];

export default function Home({ signupEnabled, trialDays, plans }: { signupEnabled: boolean; trialDays: number; plans: PlanCard[] }) {
    return (
        <SiteLayout signupEnabled={signupEnabled}>
            <Head title="CRM for Facebook, Instagram and WhatsApp leads" />

            {/* Hero */}
            <section className="relative -mt-16 overflow-hidden pt-32">
                <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                    <div className="absolute -left-24 top-0 h-96 w-96 animate-blob rounded-full bg-indigo-300/40 blur-3xl" />
                    <div className="absolute -right-24 top-24 h-96 w-96 animate-blob rounded-full bg-fuchsia-300/40 blur-3xl [animation-delay:-5s]" />
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
                </div>
                <div className="mx-auto max-w-4xl px-5 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-3 py-1 text-xs font-semibold text-indigo-700 backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Built for Facebook, Instagram &amp; WhatsApp leads
                    </span>
                    <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl">
                        Turn every ad click and chat into a <span className="gradient-text">paying customer</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        The lightweight CRM that captures leads from your Meta ads, runs your WhatsApp conversations and keeps your whole team on the same pipeline.
                    </p>
                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        {signupEnabled && (
                            <Link href="/signup" className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-xl">
                                Start your {trialDays}-day free trial
                            </Link>
                        )}
                        <Link href="/pricing" className="rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 font-semibold text-slate-800 transition hover:bg-white">
                            View pricing
                        </Link>
                    </div>
                    <p className="mt-4 text-sm text-slate-500">No credit card required · Set up in minutes</p>
                </div>

                <div className="relative mx-auto mt-16 max-w-5xl px-5">
                    <Reveal>
                        <PipelineMockup />
                    </Reveal>
                    <StatChip label="New leads today" value="+24" className="absolute -left-10 top-24 hidden animate-float lg:block" />
                    <StatChip label="Win rate" value="38%" className="absolute -right-10 bottom-16 hidden animate-float-slow lg:block" />
                </div>
            </section>

            {/* Capability strip */}
            <section className="overflow-hidden border-y border-slate-100 bg-slate-50/60 py-6" aria-label="Capabilities">
                <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-slate-400">
                    {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
                        <span key={i}>{b}</span>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
                <Reveal className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Features</p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Everything your sales team needs, nothing it doesn&apos;t</h2>
                    <p className="mt-4 text-slate-600">Simple enough to roll out this week, powerful enough to run your whole funnel.</p>
                </Reveal>
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {FEATURES.map(([icon, title, body, grad], i) => (
                        <Reveal key={title} delay={(i % 3) * 100}>
                            <div className="group h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${grad} text-white shadow-md transition group-hover:scale-110`}>
                                    <Icon name={icon} />
                                </span>
                                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* WhatsApp + Meta */}
            <section id="integrations" className="scroll-mt-20 bg-gradient-to-b from-slate-50 to-white py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
                    <Reveal>
                        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">WhatsApp &amp; Meta integrations</p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Your ads and your chats, finally in one place</h2>
                        <ul className="mt-8 space-y-5">
                            {[
                                ['Facebook & Instagram Lead Ads', 'Connect your Page once. Every new form submission becomes a lead with its campaign, ad and form details.'],
                                ['WhatsApp Cloud API inbox', 'Two-way conversations, message templates and delivery status, all linked to the lead record.'],
                                ['Secure by default', 'Credentials are stored encrypted per company and webhooks are verified with signatures.'],
                            ].map(([t, b]) => (
                                <li key={t} className="flex gap-4">
                                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">✓</span>
                                    <span>
                                        <span className="block font-semibold">{t}</span>
                                        <span className="text-sm leading-6 text-slate-600">{b}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal delay={150} className="flex justify-center lg:justify-end">
                        <div className="animate-float-slow">
                            <ChatMockup />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* How it works */}
            <section className="mx-auto max-w-7xl px-5 py-24">
                <Reveal className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Up and running in three steps</h2>
                </Reveal>
                <div className="mt-14 grid gap-8 md:grid-cols-3">
                    {STEPS.map(([n, t, b], i) => (
                        <Reveal key={n} delay={i * 120}>
                            <div className="relative rounded-3xl border border-slate-200 bg-white p-7">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-500 font-bold text-white">{n}</span>
                                <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{b}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Testimonials (placeholders) */}
            <section className="bg-slate-50 py-24">
                <div className="mx-auto max-w-7xl px-5">
                    <Reveal className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Loved by growing sales teams</h2>
                    </Reveal>
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {QUOTES.map(([q, n, r], i) => (
                            <Reveal key={i} delay={i * 100}>
                                <figure className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                                    <div className="text-amber-400" aria-label="5 out of 5 stars">★★★★★</div>
                                    <blockquote className="mt-4 leading-7 text-slate-700">&ldquo;{q}&rdquo;</blockquote>
                                    <figcaption className="mt-6 flex items-center gap-3">
                                        <span className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-200 to-fuchsia-200" />
                                        <span className="text-sm">
                                            <span className="block font-semibold">{n}</span>
                                            <span className="text-slate-500">{r}</span>
                                        </span>
                                    </figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
                <Reveal className="mx-auto mb-14 max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h2>
                    <p className="mt-4 text-slate-600">Start free for {trialDays} days. Upgrade when you&apos;re ready.</p>
                </Reveal>
                <PlanCards plans={plans} signupEnabled={signupEnabled} />
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-20 px-5 pb-24">
                <Reveal className="mx-auto mb-10 max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
                </Reveal>
                <Faq />
            </section>

            {/* Final CTA */}
            <section className="px-5 pb-24">
                <Reveal>
                    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 px-8 py-16 text-center text-white">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to stop losing leads?</h2>
                        <p className="mx-auto mt-4 max-w-xl text-indigo-100">Create your workspace in a minute and bring your team along.</p>
                        {signupEnabled && (
                            <Link href="/signup" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5">
                                Start your free trial
                            </Link>
                        )}
                    </div>
                </Reveal>
            </section>
        </SiteLayout>
    );
}
