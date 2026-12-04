<?php

namespace App\Services\Leads;

use App\Enums\Priority;
use App\Models\Lead;
use App\Models\PipelineStage;
use Carbon\CarbonInterface;

/**
 * Rule-based lead score (0-100) and "gone quiet" flag, computed on the fly from fields the lead already has.
 * Nothing is stored, so there is nothing to migrate or keep in sync, and it is explainable: every point comes with a reason.
 *
 *   priority   high 25 / medium 15 / low 5
 *   value      0 / <10k 5 / <50k 10 / >=50k 15            (estimated_value, any currency: only relative size matters)
 *   reachable  phone 10 + e-mail 5 (+5 when both)
 *   engagement contacted <=3d 30 / <=7d 20 / <=14d 10 / <=30d 5 / older or never 0
 *   freshness  created <=7d 10 / <=30d 5                  (a new lead is worth acting on)
 *
 * Leads in a won/lost stage or archived are not scored (null): the number is only a to-do ranking for open work.
 * "stale" (Pipedrive's "rotting deal"): an open lead with no contact, or none since creation, for crm.stale_days.
 */
class LeadScore
{
    /** @return array{value: int, band: 'hot'|'warm'|'cold', stale: bool, reasons: list<string>}|null */
    public static function for(Lead $lead, ?CarbonInterface $now = null): ?array
    {
        $now ??= now();
        /** @var PipelineStage|null $stage */
        $stage = $lead->relationLoaded('stage') ? $lead->stage : null;
        /** @var Priority $priority */
        $priority = $lead->priority;
        /** @var CarbonInterface|null $lastContact */
        $lastContact = $lead->last_contacted_at;
        /** @var CarbonInterface|null $createdAt */
        $createdAt = $lead->created_at;
        if ($lead->isArchived() || ($stage !== null && $stage->outcome !== 'open')) {
            return null;
        }

        $points = 0;
        $reasons = [];
        $add = function (int $p, string $why) use (&$points, &$reasons): void {
            if ($p > 0) {
                $points += $p;
                $reasons[] = "+{$p} {$why}";
            }
        };

        $add(match ($priority) {
            Priority::High => 25, Priority::Medium => 15, default => 5
        }, $priority->value.' priority');

        $value = (float) ($lead->estimated_value ?? 0);
        $add($value >= 50000 ? 15 : ($value >= 10000 ? 10 : ($value > 0 ? 5 : 0)), 'estimated value');

        $add($lead->phone_e164 ? 10 : 0, 'has phone');
        $add($lead->email ? 5 : 0, 'has e-mail');
        $add($lead->phone_e164 && $lead->email ? 5 : 0, 'reachable two ways');

        $contactDays = $lastContact?->diffInDays($now, true);
        $add($contactDays === null ? 0 : ($contactDays <= 3 ? 30 : ($contactDays <= 7 ? 20 : ($contactDays <= 14 ? 10 : ($contactDays <= 30 ? 5 : 0)))), 'recent contact');

        $ageDays = $createdAt?->diffInDays($now, true);
        $add($ageDays === null ? 0 : ($ageDays <= 7 ? 10 : ($ageDays <= 30 ? 5 : 0)), 'new lead');

        $points = min(100, $points);
        $quietSince = $lastContact ?? $createdAt;
        $staleDays = (int) config('crm.stale_days', 7);

        return [
            'value' => $points,
            'band' => $points >= 60 ? 'hot' : ($points >= 35 ? 'warm' : 'cold'),
            'stale' => $quietSince !== null && $quietSince->diffInDays($now, true) >= $staleDays,
            'reasons' => $reasons,
        ];
    }
}
