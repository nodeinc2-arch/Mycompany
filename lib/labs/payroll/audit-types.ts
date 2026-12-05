// Audit log — pure types, severities and labels. DB-FREE so client components
// (the audit page UI) can import them without pulling the durable store (db.ts /
// pg-adapter / postgres) into the browser bundle. The store logic lives in
// audit.ts, which re-exports these for server callers.

/** Closed taxonomy of auditable actions. Extend deliberately. */
export type AuditAction =
  | "auth.signin"
  | "auth.signout"
  | "run.calculated"
  | "run.approved"
  | "payment.released"
  | "bank.connected"
  | "bank.disconnected"
  | "rates.viewed"
  | "rates.verified"
  | "report.exported"

export type AuditSeverity = "info" | "notice" | "critical"

export type AuditEvent = {
  id: string
  /** ISO timestamp. */
  ts: string
  tenantId: string
  /** Who performed it (email / name). */
  actor: string
  action: AuditAction
  /** What it acted on, e.g. a run id or bank name. */
  target?: string
  /** Free-form extra context. */
  details?: string
  severity: AuditSeverity
}

/** Default severity per action — money/credential events are louder. */
export const SEVERITY: Record<AuditAction, AuditSeverity> = {
  "auth.signin": "info",
  "auth.signout": "info",
  "run.calculated": "info",
  "run.approved": "notice",
  "payment.released": "critical",
  "bank.connected": "critical",
  "bank.disconnected": "critical",
  "rates.viewed": "info",
  "rates.verified": "notice",
  "report.exported": "notice",
}

export const auditActionLabel: Record<AuditAction, string> = {
  "auth.signin": "Signed in",
  "auth.signout": "Signed out",
  "run.calculated": "Pay run calculated",
  "run.approved": "Pay run approved",
  "payment.released": "Payment released",
  "bank.connected": "Bank connected",
  "bank.disconnected": "Bank disconnected",
  "rates.viewed": "Tax rates viewed",
  "rates.verified": "Tax rates verified",
  "report.exported": "Report exported",
}
