<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/** The public marketing website. Signed-in users hitting / go straight to their CRM. */
class SiteController extends Controller
{
    public function home(Request $request): Response|RedirectResponse
    {
        if ($request->user() !== null) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('Site/Home', $this->shared());
    }

    public function pricing(): Response
    {
        return Inertia::render('Site/Pricing', $this->shared() + ['plans' => $this->plans()]);
    }

    /** @return array<string, mixed> */
    private function shared(): array
    {
        return [
            'signupEnabled' => (bool) config('crm.signup_enabled'),
            'trialDays' => (int) config('plans.trial_days'),
            'plans' => $this->plans(),
        ];
    }

    /** @return list<array<string, mixed>> */
    private function plans(): array
    {
        $symbol = (string) config('plans.currency_symbol');

        return collect(config('plans.plans'))->map(fn (array $plan, string $key) => [
            'key' => $key,
            'name' => $plan['name'],
            'tagline' => $plan['tagline'],
            'price' => $symbol.number_format($plan['price']),
            'highlight' => $plan['highlight'],
            'features' => $plan['features'],
        ])->values()->all();
    }
}
