<?php

namespace Tests\Feature\Crm;

use App\Enums\RoleName;
use App\Models\AuditLog;
use App\Models\PipelineStage;
use App\Models\Tenant;
use App\Models\User;
use Tests\TestCase;

class ForecastTest extends TestCase
{
    private Tenant $t;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        [$this->t, $this->admin] = $this->provision('Alpha');
    }

    private function as(?User $user = null): static
    {
        return $this->actingInTenant($user ?? $this->admin, $this->t);
    }

    private function stage(string $key): PipelineStage
    {
        return $this->runIn($this->t, fn () => PipelineStage::query()->where('key', $key)->firstOrFail());
    }

    public function test_new_workspaces_get_default_probabilities(): void
    {
        $this->assertSame(10, $this->stage('new')->win_probability);
        $this->assertSame(85, $this->stage('negotiation')->win_probability);
        $this->assertSame(100, $this->stage('won')->win_probability);
        $this->assertSame(0, $this->stage('lost')->win_probability);
    }

    public function test_report_forecast_weights_open_value_by_stage_probability(): void
    {
        $this->lead($this->t, ['estimated_value' => '1000.00'], 'qualified'); // 50%
        $this->lead($this->t, ['estimated_value' => '2000.00'], 'qualified'); // 50%
        $this->lead($this->t, ['estimated_value' => '1000.00'], 'negotiation'); // 85%
        $this->lead($this->t, ['estimated_value' => '9999.00'], 'won'); // not open
        $this->lead($this->t, ['estimated_value' => '500.00', 'archived_at' => now()], 'new'); // archived
        [$beta] = $this->provision('Beta');
        $this->lead($beta, ['estimated_value' => '7777.00'], 'qualified');

        $f = $this->as()->get('/reports')->assertOk()->viewData('page')['props']['report']['forecast'];

        $this->assertSame('4000.00', $f['total_value']);
        $this->assertSame('2350.00', $f['weighted_value']); // 3000*.5 + 1000*.85
        $q = collect($f['stages'])->firstWhere('name', 'Qualified');
        $this->assertSame(2, $q['count']);
        $this->assertSame(50, $q['probability']);
        $this->assertSame('1500.00', $q['weighted']);
    }

    public function test_admin_edits_probability_and_it_is_audited_and_validated(): void
    {
        $id = $this->stage('qualified')->id;

        $this->as()->patch("/settings/pipeline/stages/$id", ['win_probability' => 65])->assertSessionHasNoErrors();
        $this->assertSame(65, $this->stage('qualified')->win_probability);
        $this->assertTrue($this->runIn($this->t, fn () => AuditLog::query()->where('action', 'pipeline.stage_updated')->exists()));

        $this->as()->patch("/settings/pipeline/stages/$id", ['win_probability' => 101])->assertSessionHasErrors('win_probability');
        $this->as()->patch("/settings/pipeline/stages/$id", ['win_probability' => -1])->assertSessionHasErrors('win_probability');
        $this->assertSame(65, $this->stage('qualified')->win_probability);
    }

    public function test_won_and_lost_stages_stay_pinned_and_outcome_change_resets_probability(): void
    {
        $won = $this->stage('won')->id;
        $this->as()->patch("/settings/pipeline/stages/$won", ['win_probability' => 10])->assertSessionHasNoErrors();
        $this->assertSame(100, $this->stage('won')->win_probability);

        $neg = $this->stage('negotiation')->id;
        $this->as()->patch("/settings/pipeline/stages/$neg", ['outcome' => 'lost'])->assertSessionHasNoErrors();
        $this->assertSame(0, $this->stage('negotiation')->win_probability);
        $this->as()->patch("/settings/pipeline/stages/$neg", ['outcome' => 'open'])->assertSessionHasNoErrors();
        $this->assertSame(20, $this->stage('negotiation')->win_probability);
    }

    public function test_new_stage_accepts_a_probability_and_non_admins_cannot_change_it(): void
    {
        $this->as()->post('/settings/pipeline/stages', ['name' => 'Site Visit', 'outcome' => 'open', 'win_probability' => 40])->assertSessionHasNoErrors();
        $this->assertSame(40, $this->stage('site_visit')->win_probability);

        $agent = $this->member($this->t, RoleName::SalesAgent);
        $this->as($agent)->patch('/settings/pipeline/stages/'.$this->stage('qualified')->id, ['win_probability' => 99])->assertForbidden();
    }
}
