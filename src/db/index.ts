import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import {
  drizzle,
  type BetterSQLite3Database,
} from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

const DEFAULT_DB_PATH = process.env.VERCEL
  ? path.join("/tmp", "roadmap.db")
  : path.join(process.cwd(), "data", "roadmap.db");

const DB_PATH = process.env.DATABASE_URL ?? DEFAULT_DB_PATH;

declare global {
  var __roadmapDb: BetterSQLite3Database<typeof schema> | undefined;
}

function createDatabase(): BetterSQLite3Database<typeof schema> {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const sqlite = new Database(DB_PATH, { timeout: 5000 });
  sqlite.pragma("busy_timeout = 5000");
  sqlite.pragma("journal_mode = WAL");

  // Ensure tables exist automatically on first query
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS task_progress (
      task_id TEXT PRIMARY KEY NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS week_notes (
      week TEXT PRIMARY KEY NOT NULL,
      content TEXT NOT NULL DEFAULT '',
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      id INTEGER PRIMARY KEY NOT NULL,
      current_view TEXT NOT NULL DEFAULT 'overview',
      selected_week TEXT NOT NULL DEFAULT '01',
      updated_at INTEGER NOT NULL
    );
  `);

  return drizzle(sqlite, { schema });
}

export function getDb(): BetterSQLite3Database<typeof schema> {
  if (!globalThis.__roadmapDb) {
    globalThis.__roadmapDb = createDatabase();
  }
  return globalThis.__roadmapDb;
}
