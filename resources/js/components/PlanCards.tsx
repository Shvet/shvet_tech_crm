import { Link } from '@inertiajs/react';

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
        <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
                <section
                    key={plan.key}
                    aria-label={`${plan.name} plan`}
                    className={`flex flex-col rounded-lg border p-6 ${plan.highlight ? 'border-indigo-600 shadow-md' : 'border-slate-200'}`}
                >
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{plan.tagline}</p>
                    <p className="mt-4 text-3xl font-bold">
                        {plan.price}
                        <span className="text-sm font-normal text-slate-500"> / month</span>
                    </p>
                    <ul className="mt-4 flex-1 space-y-2 text-sm">
                        {plan.features.map((f) => (
                            <li key={f}>✓ {f}</li>
                        ))}
                    </ul>
                    {signupEnabled && (
                        <Link href="/signup" className="mt-6 rounded-md bg-indigo-700 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-800">
                            Start free trial
                        </Link>
                    )}
                </section>
            ))}
        </div>
    );
}
