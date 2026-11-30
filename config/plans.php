<?php

/*
| Subscription plans shown on the public pricing page and stored on each workspace (tenants.plan).
| Billing is not wired up yet: every new workspace starts on `default` with a free trial. `seats` is advertised
| on the pricing page; enforcement/billing is a follow-up.
*/
return [
    'default' => 'starter',
    'trial_days' => (int) env('CRM_TRIAL_DAYS', 14),
    'currency_symbol' => env('CRM_PRICE_SYMBOL', '₹'),

    'plans' => [
        'starter' => [
            'name' => 'Starter', 'price' => 999, 'seats' => 3, 'highlight' => false,
            'tagline' => 'For small teams getting their leads in order.',
            'features' => ['Up to 3 users', 'Leads, pipeline and follow-ups', 'Facebook & Instagram Lead Ads', 'CSV import & export'],
        ],
        'growth' => [
            'name' => 'Growth', 'price' => 2999, 'seats' => 10, 'highlight' => true,
            'tagline' => 'For sales teams that live in WhatsApp.',
            'features' => ['Up to 10 users', 'Everything in Starter', 'WhatsApp shared inbox & templates', 'Reports and daily reminders'],
        ],
        'scale' => [
            'name' => 'Scale', 'price' => 7999, 'seats' => 30, 'highlight' => false,
            'tagline' => 'For multi-team organisations.',
            'features' => ['Up to 30 users', 'Everything in Growth', 'Role-based access', 'Priority support'],
        ],
    ],
];
