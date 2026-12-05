// Postgres adapter — makes a Supabase (Canada, ca-central-1) Postgres database
// look exactly like the Cloudflare D1 binding the stores already use.
//
// Why: Node2 Payroll's whole pitch is Canadian data residency, but Cloudflare
// D1 has no Canada region (it runs in ENAM/US). The durable store must physically
// live in Canada. Supabase Postgres in `ca-central-1` (Montreal) satisfies that,
// and Postgres Row-Level Security lets tenant isolation be enforced IN THE DB.
//
// The stores all speak the D1ish contract:
//   db.prepare(sql).bind(...args).run() | .all<T>() | .first<T>()
// This adapter implements that same interface on top of `postgres` (postgres.js),
// so NOT A SINGLE STORE CHANGES. db.ts returns this when DATABASE_URL is set.
//
// IMPORTANT — lazy import: `postgres` pulls in Node's `tls`/`net`. db.ts is
// transitively imported by a client component (auth/tenant → sign-in page), so a
// top-level `import postgres` leaks those Node builtins into the client/edge
// bundle and breaks the build. We therefore import `postgres` DYNAMICALLY, inside
// the query path, which only ever runs on the server — the client bundle never
// resolves it. pgDatabase() stays synchronous (returns a thin wrapper); the real
// connection opens on the first query.
//
// SQLite→Postgres dialect translation handled here so the stores' existing SQL
// runs unchanged on PG:
//   1. Positional params:   `?`                 → `$1, $2, …`
//   2. Insert-or-ignore:    `INSERT OR IGNORE`  → `INSERT` + `ON CONFLICT DO NOTHING`
//   The stores' `ON CONFLICT(col) DO UPDATE SET x = excluded.x` upsert syntax is
//   already valid in both SQLite and Postgres.

import type { D1ish, D1Preparedish } from "./db"

type PgUnsafe = (query: string, params?: unknown[]) => Promise<Array<Record<string, unknown>>>

/** Rewrite a store's SQLite SQL into Postgres-compatible SQL. */
function translate(query: string): string {
  let q = query
  const insertOrIgnore = /insert\s+or\s+ignore\s+into/i.test(q)
  if (insertOrIgnore) {
    q = q.replace(/insert\s+or\s+ignore\s+into/i, "INSERT INTO")
  }
  let n = 0
  q = q.replace(/\?/g, () => `$${++n}`)
  if (insertOrIgnore && !/on\s+conflict/i.test(q)) {
    q = `${q.trimEnd().replace(/;?\s*$/, "")} ON CONFLICT DO NOTHING`
  }
  return q
}

// Lazily-created postgres.js client, keyed by connection string. The dynamic
// import keeps `postgres` (and its tls/net deps) out of the client bundle.
let clientPromise: Promise<PgUnsafe> | null = null
let clientUrl: string | null = null

function getUnsafe(connectionString: string): Promise<PgUnsafe> {
  if (clientPromise && clientUrl === connectionString) return clientPromise
  clientUrl = connectionString
  clientPromise = import("postgres").then(({ default: postgres }) => {
    // Supabase requires TLS. `prepare: false` is required for the transaction
    // pooler (pgBouncer) behind Supabase's pooled (…:6543) connection string.
    const sql = postgres(connectionString, {
      ssl: "require",
      prepare: false,
      max: 3,
      idle_timeout: 20,
    })
    return ((query: string, params?: unknown[]) =>
      sql.unsafe(query, params as never)) as unknown as PgUnsafe
  })
  return clientPromise
}

class PgPrepared implements D1Preparedish {
  private params: unknown[] = []
  constructor(
    private readonly connectionString: string,
    private readonly query: string,
  ) {}

  bind(...values: unknown[]): D1Preparedish {
    this.params = values
    return this
  }

  private async exec(): Promise<Array<Record<string, unknown>>> {
    const unsafe = await getUnsafe(this.connectionString)
    return unsafe(translate(this.query), this.params)
  }

  async run(): Promise<unknown> {
    await this.exec()
    return { success: true }
  }

  async all<T = Record<string, unknown>>(): Promise<{ results: T[] }> {
    const rows = (await this.exec()) as unknown as T[]
    return { results: rows }
  }

  async first<T = Record<string, unknown>>(): Promise<T | null> {
    const rows = (await this.exec()) as unknown as T[]
    return rows.length > 0 ? rows[0] : null
  }
}

class PgDatabase implements D1ish {
  constructor(private readonly connectionString: string) {}
  prepare(query: string): D1Preparedish {
    return new PgPrepared(this.connectionString, query)
  }
}

/**
 * Build a D1ish database backed by Postgres (Supabase, Canada), or null if no
 * connection string is configured. Synchronous and dependency-free at import
 * time — the `postgres` module is imported lazily on the first query.
 */
export function pgDatabase(connectionString: string | undefined | null): D1ish | null {
  if (!connectionString) return null
  return new PgDatabase(connectionString)
}
