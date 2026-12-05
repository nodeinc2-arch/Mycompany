# Canada data residency — requirements & migration plan

> **Why this matters:** Node2 Payroll's whole pitch is "your data stays in
> Canada, PIPEDA/Law 25-aware." Canadian payroll data (SINs, banking, pay) is
> highly sensitive personal information. The database must physically store it in
> Canada for that claim to be true.

## Current state (the gap)

- **Datastore:** Cloudflare D1 (`payca`, binding `PAYCA_DB`).
- **Region today:** `running_in_region: ENAM` — **Eastern North America (US)**, not Canada.
- **Problem:** Cloudflare D1 has **no Canada region** (only ENAM, WEUR, APAC). So D1
  cannot satisfy a Canadian data-residency requirement, no matter the config.
- **Impact:** a compliance-conscious customer (or their lawyer) would flag this.
  It contradicts `/compliance` and the hero's "private by default, Canadian-compliant."

## Requirement

**Everything runs on a Canadian database.** Payroll/employee data (and backups)
must be **stored and processed in Canada** (`ca-central-1`, Montreal, is the
standard Canadian cloud region). This covers:

- Primary database storage
- Backups / point-in-time recovery
- Any read replicas
- Log/audit storage that contains personal data

## Business model: DB cost is baked into the SaaS price

The customer **does not pay for infrastructure separately** — the Canadian
database cost is absorbed into the software subscription (standard SaaS). The
flat monthly plan ($249/mo today) covers hosting + the Canada DB.

- **Standard tier (shared, Canada DB):** everyone gets Canadian data residency on
  shared, strongly-isolated infra. DB cost is a margin line inside the sub price.
- **Premium tier (dedicated silo):** a customer who wants their **own** database /
  cloud pays for that dedicated infra on top — the per-tenant silo (see
  `tenant-isolation.md`). This is the upsell, not the default.

Pricing implication: as headcount/tenants grow, per-tenant DB cost must stay
below the per-tenant margin. Supabase's free tier covers the first customers;
model the cost-per-tenant before scaling so the flat price stays profitable.

## Recommended target: Supabase (Postgres) in `ca-central-1`

| Criterion | Fit |
| --- | --- |
| Canada region | ✅ `ca-central-1` (Canada Central) available |
| Free tier | ✅ Generous — fine for first customer(s) |
| Type | ✅ Real Postgres (relational, migrations, RLS) |
| Row-level security | ✅ Postgres RLS can enforce tenant isolation **in the database**, not just app code |
| Per-tenant silo path | ✅ Supports per-customer projects/DBs later (our silo seam) |
| On-prem future | ✅ Postgres is portable to a customer's own infra |

Alternatives considered: **Neon** (no Canada region yet), **AWS RDS/Aurora
`ca-central-1`** (Canada ✅ but limited free tier, heavier ops), **self-host in
Canada** (the premium on-prem/silo path).

## Migration plan (evening-sized, sequential)

The stores are already built behind a single accessor (`lib/labs/payroll/db.ts`),
which is the seam that makes this a swap rather than a rewrite.

**Code is done (committed):**

- ✅ **Postgres adapter** (`lib/labs/payroll/pg-adapter.ts`) implements the exact
  `D1ish` contract (`prepare().bind().run()/all()/first()`) on top of `postgres`
  (postgres.js), translating SQLite→PG dialect (`?`→`$n`, `INSERT OR IGNORE`→
  `ON CONFLICT DO NOTHING`). **No store changed.**
- ✅ **`db.ts` now prefers Postgres** when `DATABASE_URL` is set, falling back to
  the D1 binding, then to the in-memory Map. New name `datastore()`; `d1()` kept
  as a back-compat alias so existing imports work unchanged.
- ✅ **Postgres schema** ported to `migrations/pg/0001_init.sql` (all of
  `0001..0007` consolidated) + **Row-Level Security** in `migrations/pg/0002_rls.sql`
  (tenant isolation enforced in the DB; audit log append-only at the storage layer).

**Remaining (operational, not code):**

1. **Stand up Supabase** project in `ca-central-1`. Set the connection string as a
   Worker secret: `wrangler secret put DATABASE_URL` (use the pooled `…:6543`
   connection string; the adapter sets `prepare:false` for the pgBouncer pooler).
   Never commit it.
2. **Apply the schema:** run `migrations/pg/0001_init.sql` then `0002_rls.sql`
   against the Supabase DB (SQL editor, or `psql "$DATABASE_URL" -f …`).
3. **Wire RLS context:** before enabling the restrictive RLS policies in prod, the
   app must call `set_config('app.tenant_id', <tenant>, true)` at the start of each
   tenant-scoped request (see `0002_rls.sql` header). Until then apply `0001` only,
   or run RLS on staging first.
4. **Data move:** export the current D1 rows, import into Postgres. Small today
   (~98 kB), so a one-shot dump/load is fine.
5. **Cut over** by setting `DATABASE_URL` in production; verify every store
   reads/writes Canada (status endpoints report `durable:true`), then decommission
   the D1 database.
6. **Update `/compliance`** — flip the data-residency note from "in progress" to
   "in place (Canada, ca-central-1)".

> **Caveat — compute vs. data:** this move puts the *data* in Canada (the
> residency requirement). Cloudflare Worker *compute* can still run at the edge
> (incl. US). If strict "Canada-only compute" is ever required, a Canadian-region
> runtime is a separate, later step — residency law is about where data lives.

## Interim honesty (until the move)

Until migration completes, `/compliance` should state the limitation plainly:
*data currently processed in a US region; Canadian residency migration in
progress.* Under-promising here protects credibility.

## Free-tier stack for "actually doing the audit"

What's needed, free-tier-friendly, to run a real audit for a first customer:

- **DB:** Supabase `ca-central-1` (free tier). ← the residency fix above.
- **AI:** local Ollama (small, private, on-prem recommended) — already wired; free.
  Optional free US-hosted model as a per-tenant opt-in (noted in tenant-isolation).
- **Hosting:** Cloudflare Workers (current) — note the Worker *compute* can run at
  the edge; residency is about where the *data* lives (the DB), which the move fixes.
- **Payments:** Stripe test mode (free) → live later.
- **Still required before real money/filing** (not free, not optional): verified
  CRA rates, a banking/processor relationship, ToS + E&O insurance. See
  `COMPLIANCE.md` and `ROADMAP.md`.

---

*Not legal advice. Data-residency obligations should be confirmed with a Canadian
privacy/fintech advisor before onboarding a real customer.*
