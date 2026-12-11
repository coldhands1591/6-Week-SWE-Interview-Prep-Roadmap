import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });
config({ path: ".env" });

const rawUrl = process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "";
let dbUrl = rawUrl;
try {
  if (rawUrl) {
    const parsed = new URL(rawUrl);
    parsed.searchParams.delete("pgbouncer");
    dbUrl = parsed.toString();
  }
} catch {
  dbUrl = rawUrl;
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: dbUrl,
  },
});
