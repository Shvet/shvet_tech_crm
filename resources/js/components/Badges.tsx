import type { LeadScore, Priority, Stage } from '../types';
import { titleCase } from '../lib/format';

const PRIORITY: Record<Priority, string> = {
    low: 'bg-slate-100 text-slate-700',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-red-100 text-red-800',
};

export function PriorityBadge({ priority }: { priority: Priority }) {
    return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${PRIORITY[priority]}`}>{titleCase(priority)}</span>;
}

const OUTCOME: Record<Stage['outcome'], string> = {
    open: 'bg-indigo-100 text-indigo-800',
    won: 'bg-green-100 text-green-800',
    lost: 'bg-slate-200 text-slate-700',
};

export function StageBadge({ stage }: { stage: Pick<Stage, 'name' | 'outcome'> | null }) {
    if (!stage) return <span className="text-slate-400">—</span>;
    return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${OUTCOME[stage.outcome]}`}>{stage.name}</span>;
}

const BAND: Record<LeadScore['band'], string> = {
    hot: 'bg-orange-100 text-orange-800',
    warm: 'bg-yellow-100 text-yellow-800',
    cold: 'bg-sky-100 text-sky-800',
};

/** Rule-based lead score with the reasons as a tooltip, plus a "gone quiet" marker. Nothing for won/lost/archived leads. */
export function ScoreBadge({ score }: { score?: LeadScore | null }) {
    if (!score) return null;
    return (
        <>
            <span title={score.reasons.join('\n')} className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${BAND[score.band]}`}>
                {titleCase(score.band)} · {score.value}
            </span>
            {score.stale && (
                <span title="No contact for a while" className="inline-block rounded bg-slate-800 px-2 py-0.5 text-xs font-medium text-white">
                    Gone quiet
                </span>
            )}
        </>
    );
}
