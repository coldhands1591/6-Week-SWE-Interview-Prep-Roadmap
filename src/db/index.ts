import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres, { type Sql } from "postgres";
import * as schema from "./schema";

declare global {
  var __roadmapSql: Sql | undefined;
  var __roadmapDb: PostgresJsDatabase<typeof schema> | undefined;
  var __roadmapInitPromise: Promise<void> | undefined;
}

function sanitizeConnectionString(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.delete("pgbouncer");
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

function getSql(): Sql {
  if (!globalThis.__roadmapSql) {
    const rawUrl = process.env.DATABASE_URL;
    if (!rawUrl) {
      throw new Error(
        "DATABASE_URL is not set. Add your Supabase Postgres connection string to .env.local or Vercel Environment Variables."
      );
    }

    // `prepare: false` is required for Supabase Transaction Pooler (port 6543)
    globalThis.__roadmapSql = postgres(sanitizeConnectionString(rawUrl), {
      prepare: false,
      max: 10,
    });
  }
  return globalThis.__roadmapSql;
}

async function ensureTables(sql: Sql): Promise<void> {
  if (!globalThis.__roadmapInitPromise) {
    globalThis.__roadmapInitPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS task_progress (
          task_id TEXT PRIMARY KEY NOT NULL,
          completed BOOLEAN NOT NULL DEFAULT FALSE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS week_notes (
          week TEXT PRIMARY KEY NOT NULL,
          content TEXT NOT NULL DEFAULT '',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS user_preferences (
          id INTEGER PRIMARY KEY NOT NULL,
          current_view TEXT NOT NULL DEFAULT 'overview',
          selected_week TEXT NOT NULL DEFAULT '01',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      globalThis.__roadmapInitPromise = undefined;
      throw err;
    });
  }
  await globalThis.__roadmapInitPromise;
}

export async function getDb(): Promise<PostgresJsDatabase<typeof schema>> {
  const sql = getSql();
  await ensureTables(sql);

  if (!globalThis.__roadmapDb) {
    globalThis.__roadmapDb = drizzle(sql, { schema });
  }
  return globalThis.__roadmapDb;
}
