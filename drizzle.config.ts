import { defineConfig } from "drizzle-kit";

// drizzle-kit does not load .env automatically. Load it here (Node 20.6+).
// .env.local wins over .env, matching Next.js conventions.
for (const file of [".env", ".env.local"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // file not present, ignore
  }
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
