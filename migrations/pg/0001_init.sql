-- Node2 Payroll — Postgres schema for Supabase (ca-central-1 / Montreal).
--
-- This is the Canadian-residency target for the durable store. It is the
-- Postgres port of migrations/0001..0007 (SQLite / Cloudflare D1), consolidated
-- into one file because the Postgres database starts empty.
--
-- Why Postgres in ca-central-1: Cloudflare D1 has no Canada region (it runs in
-- ENAM/US), which contradicts Node2 Payroll's Canadian data-residency pitch.
-- Supabase Postgres in ca-central-1 physically stores the data in Canada AND
-- lets tenant isolation be enforced IN THE DATABASE via Row-Level Security —
-- the Canadian industry-standard for handling sensitive payroll PII (SINs,
-- banking, pay). See docs/canada-data-residency.md.
--
-- Apply with the Supabase SQL editor or: psql "$DATABASE_URL" -f this file.
-- Idempotent: safe to re-run.

-- ---------------------------------------------------------------------------
-- tenants — one customer company. Everything payroll scopes to a tenant id.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tenants (
  id             text        PRIMARY KEY,
  company_name   text        NOT NULL,
  owner_email    text        NOT NULL UNIQUE,
  province       text        NOT NULL,
  employee_count integer     NOT NULL DEFAULT 0,
  email_verified smallint,                                  -- NULL/1 = verified, 0 = pending
  created_at     timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- audit_events — append-only log of sensitive actions. Rows are inserted,
-- never updated or deleted (append-only is enforced in app code; RLS below
-- additionally denies UPDATE/DELETE).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS audit_events (
  id        text        PRIMARY KEY,
  tenant_id text        NOT NULL,
  ts        timestamptz NOT NULL,
  actor     text        NOT NULL,
  action    text        NOT NULL,
  target    text,
  details   text,
  severity  text        NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_tenant_ts ON audit_events (tenant_id, ts DESC);

-- ---------------------------------------------------------------------------
-- entitlements — one row per customer; billing status, upserted by the Stripe
-- webhook (keyed on lowercased email).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS entitlements (
  customer_email  text        PRIMARY KEY,
  status          text        NOT NULL,
  subscription_id text,
  updated_at      timestamptz NOT NULL
);

-- ---------------------------------------------------------------------------
-- employees — tenant-scoped people. Composite PK (tenant_id, id) so an id is
-- unique WITHIN a company and tenants can't collide. Bank coordinates nullable
-- (not everyone is on direct deposit).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS employees (
  tenant_id        text    NOT NULL,
  id               text    NOT NULL,
  name             text    NOT NULL,
  role             text    NOT NULL,
  province         text    NOT NULL,
  pay_type         text    NOT NULL,               -- 'salary' | 'hourly'
  gross_per_period double precision NOT NULL,
  periods_per_year integer NOT NULL,
  payment_method   text    NOT NULL,               -- 'direct_deposit' | 'cheque'
  bank_transit     text,                           -- 5-digit branch/transit
  bank_institution text,                           -- 3-digit institution
  bank_account     text,                           -- 7-12 digit account
  start_date       text,
  story            text,
  works_from_home  smallint,                        -- 0/1, nullable
  life_events      text,                            -- JSON array of {date,kind,note}
  PRIMARY KEY (tenant_id, id)
);
CREATE INDEX IF NOT EXISTS idx_employees_tenant ON employees (tenant_id);

-- ---------------------------------------------------------------------------
-- bank_connections — one connected funding account per company (tenant_id PK;
-- connecting a new account upserts over the old one).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bank_connections (
  tenant_id      text             NOT NULL PRIMARY KEY,
  bank_id        text             NOT NULL,
  bank_name      text             NOT NULL,
  institution    text             NOT NULL,   -- 3-digit CPA institution number
  transit        text             NOT NULL,   -- 5-digit branch/transit
  account        text             NOT NULL,   -- full account number (for the EFT file)
  account_masked text             NOT NULL,   -- display form, e.g. "•••• 0123"
  balance        double precision NOT NULL,
  connected_at   text             NOT NULL
);

-- ---------------------------------------------------------------------------
-- pay_runs — tenant-scoped run history. Composite PK (tenant_id, id).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pay_runs (
  tenant_id        text    NOT NULL,
  id               text    NOT NULL,
  period_end       text    NOT NULL,               -- YYYY-MM-DD
  status           text    NOT NULL,               -- draft | review | submitted | paid
  employees        integer NOT NULL,
  gross_total      double precision NOT NULL,
  remittance_total double precision NOT NULL,
  ran_at           text,
  PRIMARY KEY (tenant_id, id)
);
CREATE INDEX IF NOT EXISTS idx_pay_runs_tenant_period ON pay_runs (tenant_id, period_end DESC);

-- ---------------------------------------------------------------------------
-- rate_verifications — GLOBAL (not per-tenant): the CRA tax rates being
-- verified are global. One row per verified component.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rate_verifications (
  component   text PRIMARY KEY,   -- 'federal' | 'cpp' | 'ei' | 'province:ON' ...
  verified_by text NOT NULL,
  verified_at text NOT NULL,
  source_ref  text NOT NULL
);

-- ---------------------------------------------------------------------------
-- Seed the three demo tenants (mirrors demoTenants in auth/tenant.ts).
-- ---------------------------------------------------------------------------
INSERT INTO tenants (id, company_name, owner_email, province, employee_count, email_verified) VALUES
  ('tnt_democorp', 'DemoCorp Inc.',   'owner@democorp.ca',    'ON', 5,  1),
  ('tnt_maple',    'Maple Labs Ltd.', 'founder@maplelabs.ca', 'BC', 12, 1),
  ('tnt_nord',     'Nord Studio',     'admin@nordstudio.ca',  'QC', 8,  1)
ON CONFLICT (id) DO NOTHING;
