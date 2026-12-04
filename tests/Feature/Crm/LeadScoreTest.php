<?php

namespace Tests\Feature\Crm;

use App\Models\Lead;
use App\Models\Tenant;
use App\Models\User;
use App\Services\Leads\LeadScore;
use Carbon\CarbonImmutable;
use Tests\TestCase;

class LeadScoreTest extends TestCase
{
    private Tenant $t;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        [$this->t, $this->admin] = $this->provision('Alpha');
        $this->travelTo(CarbonImmutable::parse('2026-12-04 12:00', 'Asia/Kolkata'));
    }

    private function score(array $attributes, string $stage = 'new'): ?array
    {
        $lead = $this->lead($this->t, $attributes, $stage);

        return $this->runIn($this->t, fn () => LeadScore::for(Lead::query()->with('stage')->findOrFail($lead->id)));
    }

    public function test_a_fresh_reachable_high_priority_lead_is_hot_and_explained(): void
    {
        $s = $this->score([
            'priority' => 'high', 'estimated_value' => '60000.00', 'phone_e164' => '+919876543210', 'email' => 'a@example.test',
            'last_contacted_at' => now()->subDay(), 'created_at' => now()->subDays(2),
        ]);

        $this->assertSame(100, $s['value']);
        $this->assertSame('hot', $s['band']);
        $this->assertFalse($s['stale']);
        $this->assertContains('+25 high priority', $s['reasons']);
    }

    public function test_an_old_untouched_lead_is_cold_and_gone_quiet(): void
    {
        $s = $this->score(['priority' => 'low', 'estimated_value' => null, 'phone_e164' => null, 'email' => null, 'last_contacted_at' => null, 'created_at' => now()->subDays(60)]);

        $this->assertSame(5, $s['value']);
        $this->assertSame('cold', $s['band']);
        $this->assertTrue($s['stale']);
    }

    public function test_quiet_threshold_follows_the_last_contact_not_creation(): void
    {
        $this->assertFalse($this->score(['last_contacted_at' => now()->subDays(6), 'created_at' => now()->subDays(60)])['stale']);
        $this->assertTrue($this->score(['last_contacted_at' => now()->subDays(8), 'created_at' => now()->subDays(60)])['stale']);
    }

    public function test_won_lost_and_archived_leads_are_not_scored(): void
    {
        $this->assertNull($this->score([], 'won'));
        $this->assertNull($this->score([], 'lost'));
        $this->assertNull($this->score(['archived_at' => now()]));
    }

    public function test_score_is_exposed_on_the_list_lead_page_and_pipeline_cards(): void
    {
        $lead = $this->lead($this->t, ['priority' => 'high', 'created_at' => now()->subDay()], 'qualified');
        $as = fn () => $this->actingInTenant($this->admin, $this->t);

        $as()->get('/leads')->assertOk()->assertInertia(fn ($p) => $p->where('leads.data.0.score.band', fn ($b) => in_array($b, ['hot', 'warm', 'cold'], true)));
        $as()->get("/leads/{$lead->public_id}")->assertOk()->assertInertia(fn ($p) => $p->has('lead.score.value'));
        $as()->get('/pipeline')->assertOk()->assertInertia(fn ($p) => $p
            ->where('columns.2.stage.win_probability', 50)
            ->has('columns.2.cards.0.score.value'));
    }
}
