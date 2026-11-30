<?php

namespace Tests\Feature\Tenancy;

use App\Actions\Tenancy\SyncTenantRoles;
use App\Enums\RoleName;
use App\Models\Lead;
use App\Models\Tenant;
use App\Models\User;
use App\Support\Facades\Tenancy;
use Tests\TestCase;

class SelfServiceSignupTest extends TestCase
{
    private function payload(array $overrides = []): array
    {
        return [
            'company_name' => 'Acme Traders',
            'name' => 'Asha Verma',
            'email' => 'asha@acme.test',
            'password' => 'Str0ngPassphrase!9',
            'password_confirmation' => 'Str0ngPassphrase!9',
            'terms' => true,
            ...$overrides,
        ];
    }

    public function test_public_website_is_reachable_by_guests(): void
    {
        $this->get('/')->assertOk()->assertInertia(fn ($p) => $p->component('Site/Home')->has('plans', 3));
        $this->get('/pricing')->assertOk()->assertInertia(fn ($p) => $p->component('Site/Pricing'));
        $this->get('/signup')->assertOk()->assertInertia(fn ($p) => $p->component('Auth/Signup'));
    }

    public function test_signed_in_users_skip_the_marketing_home(): void
    {
        [$tenant, $admin] = $this->provision('Existing Co');

        $this->actingInTenant($admin, $tenant)->get('/')->assertRedirect('/dashboard');
    }

    public function test_signup_creates_an_isolated_workspace_and_signs_the_admin_in(): void
    {
        $this->post('/signup', $this->payload())->assertRedirect('/dashboard');

        $user = User::query()->where('email', 'asha@acme.test')->firstOrFail();
        $tenant = Tenant::query()->where('name', 'Acme Traders')->firstOrFail();

        $this->assertAuthenticatedAs($user);
        $this->assertSame('starter', $tenant->plan);
        $this->assertNotNull($tenant->trial_ends_at);
        $this->assertTrue($this->runIn($tenant, fn () => $user->fresh()->hasRole(SyncTenantRoles::roleFor(RoleName::Admin))));

        $this->get('/dashboard')->assertOk();
    }

    public function test_two_signups_cannot_see_each_others_data(): void
    {
        [$existing] = $this->provision('Existing Co');
        $foreign = $this->lead($existing, ['full_name' => 'Secret Lead']);

        $this->post('/signup', $this->payload())->assertRedirect('/dashboard');
        $newTenant = Tenant::query()->where('name', 'Acme Traders')->firstOrFail();

        $this->get('/leads')->assertOk()->assertDontSee('Secret Lead');
        $this->get('/leads/'.$foreign->public_id)->assertNotFound();
        $this->assertSame(0, $this->runIn($newTenant, fn () => Lead::query()->count()));
        $this->assertSame(1, $this->runIn($existing, fn () => Lead::query()->count()));
    }

    public function test_company_name_collisions_get_distinct_slugs(): void
    {
        $this->post('/signup', $this->payload())->assertRedirect('/dashboard');
        $this->asGuest()->post('/signup', $this->payload(['email' => 'other@acme.test']))->assertRedirect('/dashboard');

        $slugs = Tenant::query()->pluck('slug');
        $this->assertCount(2, $slugs->unique());
    }

    public function test_an_existing_email_cannot_be_attached_to_a_new_workspace(): void
    {
        [, $admin] = $this->provision('Existing Co', 'owner@existing.test');

        $this->post('/signup', $this->payload(['email' => 'owner@existing.test']))->assertSessionHasErrors('email');

        $this->assertGuest();
        $this->assertSame(1, Tenant::query()->count());
        $this->assertSame(1, Tenancy::withoutScope(fn () => $admin->allMemberships()->count()));
    }

    public function test_weak_password_and_missing_terms_are_rejected(): void
    {
        $this->post('/signup', $this->payload(['password' => 'short', 'password_confirmation' => 'short']))->assertSessionHasErrors('password');
        $this->post('/signup', $this->payload(['terms' => false]))->assertSessionHasErrors('terms');
        $this->assertSame(0, Tenant::query()->count());
    }

    public function test_signup_can_be_disabled(): void
    {
        config(['crm.signup_enabled' => false]);

        $this->get('/signup')->assertNotFound();
        $this->post('/signup', $this->payload())->assertNotFound();
        $this->assertSame(0, Tenant::query()->count());
    }
}
