<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Tenancy\ProvisionTenant;
use App\Http\Controllers\Controller;
use App\Http\Middleware\ResolveTenant;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Self-service signup: a new business creates its own isolated workspace and becomes its Admin.
 * An e-mail that already has an account is rejected (never attached to a new workspace without proving ownership).
 */
class SignupController extends Controller
{
    public function create(): Response
    {
        abort_unless(config('crm.signup_enabled'), 404);

        return Inertia::render('Auth/Signup', ['trialDays' => (int) config('plans.trial_days')]);
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless(config('crm.signup_enabled'), 404);

        $data = $request->validate([
            'company_name' => ['required', 'string', 'min:2', 'max:120'],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', Password::defaults()],
            'terms' => ['accepted'],
        ], ['email.unique' => 'An account with this e-mail already exists. Sign in instead.']);

        $result = (new ProvisionTenant)(
            $data['company_name'],
            $data['email'],
            $data['name'],
            $this->freeSlug($data['company_name']),
            $data['password'],
        );

        /** @var User $admin */
        $admin = $result['admin'];
        /** @var Tenant $tenant */
        $tenant = $result['tenant'];

        event(new Registered($admin));

        Auth::login($admin);
        $request->session()->regenerate();
        $request->session()->put(ResolveTenant::SESSION_KEY, $tenant->getKey());

        return redirect()->route('dashboard');
    }

    private function freeSlug(string $name): string
    {
        $base = Str::limit(Str::slug($name) ?: 'workspace', 50, '');
        $slug = $base;

        while (Tenant::query()->where('slug', $slug)->exists()) {
            $slug = $base.'-'.Str::lower(Str::random(5));
        }

        return $slug;
    }
}
