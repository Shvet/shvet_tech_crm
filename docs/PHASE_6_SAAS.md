# Phase 6 — Multi-tenant SaaS: audit, signup and public website

## Audit (what was already multi-tenant)
Single database, `tenant_id` on every tenant-owned table, enforced by the `BelongsToTenant` global scope
(`app/Tenancy`), composite FKs, per-tenant roles/permissions, a `tenant` middleware that re-validates membership on every
request, tenant-aware queue jobs, and per-tenant Meta/WhatsApp connections with webhook events routed to the owning
tenant. Covered by `tests/Feature/Tenancy`.

## Gaps found
1. No self-service way to create a tenant: workspaces could only be provisioned by an operator, so in practice only one
   client could use the app.
2. No public website: `/` redirected to the login screen.
3. No plan/trial concept on a tenant.

## What this phase adds
- `/signup` (guest only, throttled, `CRM_SIGNUP_ENABLED` kill switch): creates tenant + Admin atomically via
  `ProvisionTenant`, signs in and opens the new workspace. An e-mail that already has an account is rejected.
- `tenants.plan` / `trial_ends_at` (default plan and trial length in `config/plans.php`, `CRM_TRIAL_DAYS`).
- Public website: `/` (guests; signed-in users go to the dashboard) and `/pricing`.
- Tests: `tests/Feature/Tenancy/SelfServiceSignupTest.php` (isolation between a self-registered tenant and an existing one).

## Not done (follow-ups)
- Billing / payment provider and seat or feature enforcement per plan, trial-expiry handling.
- E-mail verification on signup.
- Subdomain-per-tenant routing and a platform super-admin console.
- Marketing copy and prices in `config/plans.php` are placeholders.
