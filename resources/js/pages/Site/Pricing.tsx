import { Head } from '@inertiajs/react';
import PlanCards, { type PlanCard } from '../../components/PlanCards';
import SiteLayout from '../../components/SiteLayout';

export default function Pricing({ signupEnabled, trialDays, plans }: { signupEnabled: boolean; trialDays: number; plans: PlanCard[] }) {
    return (
        <SiteLayout signupEnabled={signupEnabled}>
            <Head title="Pricing" />
            <div className="mx-auto max-w-6xl px-4 py-16">
                <h1 className="text-center text-3xl font-bold">Pricing</h1>
                <p className="mb-10 mt-2 text-center text-slate-600">Every plan starts with a {trialDays}-day free trial. No card required.</p>
                <PlanCards plans={plans} signupEnabled={signupEnabled} />
            </div>
        </SiteLayout>
    );
}
