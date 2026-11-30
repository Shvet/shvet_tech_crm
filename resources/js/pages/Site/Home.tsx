import { Head, Link } from '@inertiajs/react';
import PlanCards, { type PlanCard } from '../../components/PlanCards';
import SiteLayout from '../../components/SiteLayout';

const FEATURES = [
    ['Lead pipeline', 'Capture every lead, move it through your own stages and never miss a follow-up.'],
    ['Facebook & Instagram Lead Ads', 'Connect your Page once; new leads from your ad forms land in the CRM within seconds.'],
    ['WhatsApp inbox', 'Chat with leads from one shared inbox, linked to the lead record.'],
    ['Your team, your data', 'Every business gets a fully separate workspace with its own users, roles and integrations.'],
];

export default function Home({ signupEnabled, trialDays, plans }: { signupEnabled: boolean; trialDays: number; plans: PlanCard[] }) {
    return (
        <SiteLayout signupEnabled={signupEnabled}>
            <Head title="CRM for Facebook, Instagram and WhatsApp leads" />
            <section className="bg-slate-50 py-20">
                <div className="mx-auto max-w-3xl px-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight">Turn every ad click and WhatsApp chat into a customer</h1>
                    <p className="mt-4 text-lg text-slate-600">
                        A lightweight CRM for sales teams: leads from Facebook and Instagram, WhatsApp conversations, a visual pipeline and follow-up reminders — in one place.
                    </p>
                    <div className="mt-8 flex justify-center gap-3">
                        {signupEnabled && (
                            <Link href="/signup" className="rounded-md bg-indigo-700 px-5 py-2.5 font-medium text-white hover:bg-indigo-800">
                                Start your {trialDays}-day free trial
                            </Link>
                        )}
                        <Link href="/pricing" className="rounded-md border border-slate-300 px-5 py-2.5 font-medium hover:bg-white">
                            See pricing
                        </Link>
                    </div>
                </div>
            </section>
            <section className="mx-auto max-w-6xl px-4 py-16">
                <h2 className="text-center text-2xl font-semibold">Everything your sales team needs</h2>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {FEATURES.map(([title, body]) => (
                        <div key={title} className="rounded-lg border border-slate-200 p-5">
                            <h3 className="font-semibold">{title}</h3>
                            <p className="mt-1 text-sm text-slate-600">{body}</p>
                        </div>
                    ))}
                </div>
            </section>
            <section className="mx-auto max-w-6xl px-4 pb-20">
                <h2 className="mb-8 text-center text-2xl font-semibold">Simple pricing</h2>
                <PlanCards plans={plans} signupEnabled={signupEnabled} />
            </section>
        </SiteLayout>
    );
}
