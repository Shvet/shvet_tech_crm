import { Head } from '@inertiajs/react';
import Faq from '../../components/Faq';
import PlanCards, { type PlanCard } from '../../components/PlanCards';
import Reveal from '../../components/Reveal';
import SiteLayout from '../../components/SiteLayout';

export default function Pricing({ signupEnabled, trialDays, plans }: { signupEnabled: boolean; trialDays: number; plans: PlanCard[] }) {
    return (
        <SiteLayout signupEnabled={signupEnabled}>
            <Head title="Pricing" />
            <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white pb-8 pt-20">
                <Reveal className="mx-auto max-w-2xl px-5 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Pricing that <span className="gradient-text">grows with you</span>
                    </h1>
                    <p className="mt-4 text-lg text-slate-600">Every plan starts with a {trialDays}-day free trial. No card required.</p>
                </Reveal>
            </section>
            <div className="mx-auto max-w-7xl px-5 pb-20 pt-10">
                <PlanCards plans={plans} signupEnabled={signupEnabled} />
            </div>
            <section id="faq" className="px-5 pb-24">
                <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">Questions? We have answers</h2>
                <Faq />
            </section>
        </SiteLayout>
    );
}
