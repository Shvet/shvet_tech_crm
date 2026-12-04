# Phase 6 — Features borrowed from the leading CRMs

## 1. Survey: what HubSpot, Zoho, Pipedrive, Salesforce, Attio and Freshsales are known for

Compiled from the vendors' public feature pages and general product knowledge (no live web research was done in this sandbox), then compared with what this repo already has.

| Feature (who is known for it) | Here today? | Value / effort | Decision |
| --- | --- | --- | --- |
| Kanban pipeline, activity timeline, tasks, dashboard, reports, CSV import/export, bulk actions (all) | Yes (Phases 2, 5) | n/a | nothing to do |
| WhatsApp / social inbox, Meta lead capture (Freshsales, Zoho, HubSpot) | Yes (Phases 3, 4) | n/a | nothing to do |
| Lead scoring (HubSpot, Zoho, Freshsales) | No | high / low | **built** |
| "Rotting" / stale-deal warning (Pipedrive) | No | high / low | **built** |
| Weighted pipeline forecast by stage probability (Pipedrive, Salesforce, Zoho) | No | high / low | **built** |
| Workflow automation rules (all) | No | high / high | later |
| Custom fields, tags / labels (Attio, Pipedrive, HubSpot) | No | high / medium | later |
| Saved views / smart lists (Attio, HubSpot) | No | medium / medium | later |
| Duplicate merge (HubSpot, Zoho) | Detection only | medium / medium | later |
| Two-way e-mail sync, calendar, call logging (all) | No | high / high (OAuth, providers) | later |
| AI summaries / next-best-action (HubSpot Breeze, Salesforce Einstein, Attio) | No | medium / medium, needs an LLM key and a privacy review | later |
| Quotes / invoices, sequences, mobile app (Zoho, HubSpot) | No | medium / high | later |

## 2. What was built

### Lead score and "gone quiet" flag
`App\Services\Leads\LeadScore` computes a 0-100 score on the fly (nothing stored, nothing to keep in sync) and returns the reasons so the UI can explain it as a tooltip.

| Signal | Points |
| --- | --- |
| Priority high / medium / low | 25 / 15 / 5 |
| Estimated value: any / 10k+ / 50k+ | 5 / 10 / 15 |
| Has phone / has e-mail / both | 10 / 5 / +5 |
| Last contact within 3 / 7 / 14 / 30 days | 30 / 20 / 10 / 5 |
| Created within 7 / 30 days | 10 / 5 |

Bands: **hot** 60+, **warm** 35+, **cold** below. Leads in a won/lost stage or archived are not scored. A lead is flagged **Gone quiet** when its last contact (or creation, if never contacted) is `CRM_STALE_DAYS` (default 7) or more days ago. Shown on the leads list, the lead page and pipeline cards.

### Weighted forecast
Each open stage has a **win chance** (0-100%, `pipeline_stages.win_probability`), editable by admins under *Pipeline stages*. Defaults: New 10, Contacted 25, Qualified 50, Proposal Sent 70, Negotiation 85; won is fixed at 100, lost at 0. Existing workspaces are backfilled by the migration (unknown custom open stages get 20). *Reports* gets a **Forecast** card: open value per stage, win chance, weighted value, and expected revenue in total. It respects lead visibility like the rest of the report. Probability changes are audited (`pipeline.stage_updated`).

## 3. Not done on purpose
Scoring weights are fixed in code, not configurable per workspace, so the number stays explainable. Automation, tags/custom fields, e-mail sync and AI summaries are listed above as follow-ups.
