// Rate verification harness for Node2 Payroll — PERSISTENCE.
//
// The pure logic (types, field snapshots, diffing) lives in verify-core.ts, which
// is DB-free and safe to import from client code. This module adds the durable
// persistence (Cloudflare D1 / Postgres via db.ts, else an in-memory map) and
// re-exports the core so existing server callers of verify.ts are unaffected.
//
// Verification is global to the deployment (rates are global, not per-tenant), so
// there's no tenant scoping here. The rate VALUES in rates-2026 are best-effort
// and unverified — only a human checking the authoritative CRA source certifies
// them; this harness makes that check fast, structured and tracked.

import { d1 } from "../db"
import type { VerificationRecord, VerifyComponent } from "./verify-core"

export * from "./verify-core"

const memory = new Map<string, VerificationRecord>()

/** Row shape in D1 (snake_case → VerificationRecord). */
type VerificationRow = {
  component: VerifyComponent
  verified_by: string
  verified_at: string
  source_ref: string
}

function rowToRecord(r: VerificationRow): VerificationRecord {
  return {
    component: r.component,
    verifiedBy: r.verified_by,
    verifiedAt: r.verified_at,
    sourceRef: r.source_ref,
  }
}

export async function getVerifications(): Promise<Record<string, VerificationRecord>> {
  const db = d1()
  if (db) {
    const { results } = await db
      .prepare("SELECT component, verified_by, verified_at, source_ref FROM rate_verifications")
      .all<VerificationRow>()
    return Object.fromEntries(results.map((r) => [r.component, rowToRecord(r)]))
  }
  return Object.fromEntries(memory)
}

export async function setVerification(rec: VerificationRecord): Promise<void> {
  const db = d1()
  if (db) {
    // Upsert on the component PK so re-verifying updates in place.
    await db
      .prepare(
        `INSERT INTO rate_verifications (component, verified_by, verified_at, source_ref)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(component) DO UPDATE SET
           verified_by = excluded.verified_by,
           verified_at = excluded.verified_at,
           source_ref = excluded.source_ref`,
      )
      .bind(rec.component, rec.verifiedBy, rec.verifiedAt, rec.sourceRef)
      .run()
  } else {
    memory.set(rec.component, rec)
  }
}

export function isVerificationDurable(): boolean {
  return d1() !== null
}
