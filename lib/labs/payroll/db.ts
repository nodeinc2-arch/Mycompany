// Shared durable-store accessor for the Node2 Payroll stores.
//
// Returns ONE object that every store talks to via the same contract:
//   db().prepare(sql).bind(...args).run() | .all<T>() | .first<T>()
//
// Backend selection (in priority order), decided here so no store changes:
//   1. Postgres (Supabase, Canada / ca-central-1) when DATABASE_URL is set.
//      This is the Canadian-data-residency target — Canadian payroll PII must be
//      stored in Canada, and Cloudflare D1 has no Canada region. See
//      docs/canada-data-residency.md.
//   2. Cloudflare D1 (binding PAYCA_DB) when bound and no DATABASE_URL — the
//      prior backend (runs in ENAM/US; kept only as a fallback during cutover).
//   3. null → the caller uses a non-durable in-memory Map (local dev, tests,
//      and before any database is configured).
//
// IMPORTANT — no static import of the Postgres adapter. This module is reachable
// from a client component (auth/session is "use client" → auth/tenant → here), so
// a top-level `import { pgDatabase } from "./pg-adapter"` would drag `postgres`
// (and Node's tls/net) into the client bundle and break the build. Instead, when
// Postgres is selected we return a small LAZY PROXY whose prepare() dynamically
// imports the adapter on first use — server-only, so the client bundle never
// resolves `postgres`. The accessor stays synchronous; the import happens inside
// the already-async query path.
//
// The accessor is named d1() for backward compatibility (every store already
// imports it); `datastore()` is a clearer alias for new code.

import { getCloudflareContext } from "@opennextjs/cloudflare"

/**
 * Minimal structural type of the database contract we use — avoids a hard
 * dependency on @cloudflare/workers-types. The Postgres adapter implements it.
 */
export interface D1ish {
  prepare(query: string): D1Preparedish
}

export interface D1Preparedish {
  bind(...values: unknown[]): D1Preparedish
  /** Run a write (INSERT/UPDATE/DELETE/DDL). */
  run(): Promise<unknown>
  /** Read all rows. */
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  /** Read the first row (or null). */
  first<T = Record<string, unknown>>(): Promise<T | null>
}

/** Read an env var from whichever runtime we're in (Workers env or process). */
function readEnv(name: string): string | undefined {
  try {
    const env = getCloudflareContext().env as unknown as Record<string, string | undefined>
    if (env?.[name]) return env[name]
  } catch {
    // No Cloudflare context (local dev / build) — fall through to process.env.
  }
  return process.env[name]
}

/**
 * A prepared statement that defers to the dynamically-imported Postgres adapter.
 * bind() records args synchronously; the terminal methods import the adapter and
 * run the query. Keeps `postgres` out of any static import graph.
 */
class LazyPgPrepared implements D1Preparedish {
  private params: unknown[] = []
  constructor(
    private readonly connectionString: string,
    private readonly query: string,
  ) {}

  bind(...values: unknown[]): D1Preparedish {
    this.params = values
    return this
  }

  private async real(): Promise<D1Preparedish> {
    const { pgDatabase } = await import("./pg-adapter")
    const db = pgDatabase(this.connectionString)
    if (!db) throw new Error("pgDatabase returned null despite a connection string")
    return db.prepare(this.query).bind(...this.params)
  }

  async run(): Promise<unknown> {
    return (await this.real()).run()
  }
  async all<T = Record<string, unknown>>(): Promise<{ results: T[] }> {
    return (await this.real()).all<T>()
  }
  async first<T = Record<string, unknown>>(): Promise<T | null> {
    return (await this.real()).first<T>()
  }
}

/** Lazy D1ish facade for Postgres — no static reference to the adapter. */
function lazyPg(connectionString: string): D1ish {
  return {
    prepare: (query: string) => new LazyPgPrepared(connectionString, query),
  }
}

/** Return the active durable store, or null to signal the in-memory fallback. */
export function datastore(): D1ish | null {
  // 1. Prefer the Canadian Postgres database when configured.
  const url = readEnv("DATABASE_URL")
  if (url) return lazyPg(url)

  // 2. Fall back to the Cloudflare D1 binding if present (legacy / cutover).
  try {
    const env = getCloudflareContext().env as unknown as { PAYCA_DB?: D1ish }
    if (env?.PAYCA_DB) return env.PAYCA_DB
  } catch {
    // No Cloudflare context — in-memory fallback.
  }

  // 3. Nothing configured.
  return null
}

/** Backward-compatible alias — existing stores import `d1`. */
export const d1 = datastore
