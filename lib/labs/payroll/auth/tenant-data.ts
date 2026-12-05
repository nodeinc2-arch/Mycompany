// Tenant shape + demo data — DB-FREE so it's safe to import from client code.
//
// This module deliberately imports nothing from the durable store (db.ts /
// pg-adapter / postgres). The client session provider (auth/session.tsx is
// "use client") needs the `Tenant` type and the `demoTenants` seed; importing
// those from tenant.ts used to drag the whole DB chain — and the `postgres`
// driver's Node builtins — into the client bundle. Keeping the pure data here
// breaks that chain at the source. Server code (auth/tenant.ts) re-exports these.

export type Tenant = {
  /** Stable tenant id — the key everything scopes to. */
  id: string
  companyName: string
  /** Billing/owner identity — entitlement is keyed on this email today. */
  ownerEmail: string
  province: string
  /** Headcount, for display. */
  employeeCount: number
  /**
   * Whether the owner email has been verified. Optional and treated as verified
   * when absent, so demo tenants and all existing code are unaffected.
   */
  emailVerified?: boolean
}

export const demoTenants: Tenant[] = [
  { id: "tnt_democorp", companyName: "DemoCorp Inc.", ownerEmail: "owner@democorp.ca", province: "ON", employeeCount: 5 },
  { id: "tnt_maple", companyName: "Maple Labs Ltd.", ownerEmail: "founder@maplelabs.ca", province: "BC", employeeCount: 12 },
  { id: "tnt_nord", companyName: "Nord Studio", ownerEmail: "admin@nordstudio.ca", province: "QC", employeeCount: 8 },
]
