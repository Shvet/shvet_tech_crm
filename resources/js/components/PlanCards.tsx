import { Link } from '@inertiajs/react';
import Reveal from './Reveal';

export interface PlanCard {
    key: string;
    name: string;
    tagline: string;
    price: string;
    highlight: boolean;
    features: string[];
}

export default function PlanCards({ plans, signupEnabled }: { plans: PlanCard[]; signupEnabled: boolean }) {
    return (
        <div className="grid items-stretch gap-6 md:grid-cols-3">
            {plans.map((plan, i) => (
                <Reveal key={plan.key} delay={i * 100} className="h-full">
                    <section
                        aria-label={`${plan.name} plan`}
                        className={`relative flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-1 ${
                            plan.highlight ? 'bg-slate-900 text-white shadow-2xl shadow-indigo-500/20 ring-1 ring-indigo-400/40' : 'border border-slate-200 bg-white shadow-sm hover:shadow-lg'
                        }`}
                    >
                        {plan.highlight && <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
                        <h3 className="text-lg font-semibold">{plan.name}</h3>
                        <p className={`mt-1 text-sm ${plan.highlight ? 'text-slate-300' : 'text-slate-600'}`}>{plan.tagline}</p>
                        <p className="mt-6 text-4xl font-bold tracking-tight">
                            {plan.price}
                            <span className={`text-sm font-normal ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}> / month</span>
                        </p>
                        <ul className="mt-6 flex-1 space-y-3 text-sm">
                            {plan.features.map((f) => (
                                <li key={f} className="flex gap-2.5">
                                    <svg viewBox="0 0 20 20" className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlight ? 'text-fuchsia-300' : 'text-indigo-600'}`} fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                                    </svg>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        {signupEnabled && (
                            <Link
                                href="/signup"
                                className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition ${
                                    plan.highlight ? 'bg-white text-slate-900 hover:bg-indigo-50' : 'bg-slate-900 text-white hover:bg-indigo-700'
                                }`}
                            >
                                Start free trial
                            </Link>
                        )}
                    </section>
                </Reveal>
            ))}
        </div>
    );
}
