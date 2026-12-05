-- Node2 Payroll — Row-Level Security (tenant isolation enforced IN THE DATABASE).
--
-- Canadian payroll data is highly sensitive PII (SINs, banking, pay). The
-- Canadian industry standard is defence-in-depth: the app already scopes every
-- query with `WHERE tenant_id = ?`, and RLS makes the database refuse to cross
-- tenants even if app code slips — belt and suspenders. It also hardens the
-- append-only audit log at the storage layer (no UPDATE/DELETE, ever).
--
-- MODEL: the app connects as a single Postgres role and tells the database which
-- tenant the current request belongs to via a per-transaction/session setting:
--     SELECT set_config('app.tenant_id', $1, true);   -- set by the app per request
-- RLS policies then compare row.tenant_id to that setting. Requests that forget
-- to set it see nothing (fail-closed), rather than everything.
--
-- NOTE ON ROLLOUT: enabling FORCE RLS before the app sets app.tenant_id would
-- make tenant-scoped reads return empty. Apply this migration together with the
-- app change that calls set_config('app.tenant_id', ...) at the start of each
-- request (see docs/canada-data-residency.md, step 4). Until then, keep RLS in
-- "enabled but permissive" by applying only the ENABLE lines and deferring the
-- restrictive policies — or apply on a staging DB first.
--
-- Apply with: psql "$DATABASE_URL" -f migrations/pg/0002_rls.sql

-- Helper: the tenant id for the current request, or '' if unset (→ matches nothing).
CREATE OR REPLACE FUNCTION app_current_tenant() RETURNS text
  LANGUAGE sql STABLE
  AS $$ SELECT coalesce(current_setting('app.tenant_id', true), '') $$;

-- ---------- Per-tenant tables ----------
ALTER TABLE employees        ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees        FORCE  ROW LEVEL SECURITY;
ALTER TABLE pay_runs         ENABLE ROW LEVEL SECURITY;
ALTER TABLE pay_runs         FORCE  ROW LEVEL SECURITY;
ALTER TABLE bank_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE bank_connections FORCE  ROW LEVEL SECURITY;
ALTER TABLE audit_events     ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events     FORCE  ROW LEVEL SECURITY;

-- employees: read/write only your own tenant's rows.
DROP POLICY IF EXISTS employees_tenant_isolation ON employees;
CREATE POLICY employees_tenant_isolation ON employees
  USING (tenant_id = app_current_tenant())
  WITH CHECK (tenant_id = app_current_tenant());

-- pay_runs: same.
DROP POLICY IF EXISTS pay_runs_tenant_isolation ON pay_runs;
CREATE POLICY pay_runs_tenant_isolation ON pay_runs
  USING (tenant_id = app_current_tenant())
  WITH CHECK (tenant_id = app_current_tenant());

-- bank_connections: same.
DROP POLICY IF EXISTS bank_connections_tenant_isolation ON bank_connections;
CREATE POLICY bank_connections_tenant_isolation ON bank_connections
  USING (tenant_id = app_current_tenant())
  WITH CHECK (tenant_id = app_current_tenant());

-- audit_events: readable/insertable only within your tenant, and APPEND-ONLY.
-- No UPDATE or DELETE policy is defined, so with FORCE RLS on, updates/deletes
-- match no policy and are rejected — the log is immutable at the DB layer.
DROP POLICY IF EXISTS audit_select_own ON audit_events;
CREATE POLICY audit_select_own ON audit_events
  FOR SELECT USING (tenant_id = app_current_tenant());

DROP POLICY IF EXISTS audit_insert_own ON audit_events;
CREATE POLICY audit_insert_own ON audit_events
  FOR INSERT WITH CHECK (tenant_id = app_current_tenant());

-- ---------- Global table (no tenant column) ----------
-- rate_verifications is intentionally global (CRA rates are global), so it is
-- NOT under tenant RLS. If you want it read-only to the app role, manage that
-- with GRANTs instead.
