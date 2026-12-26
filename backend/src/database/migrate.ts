import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { pool } from "./connection.js";

const migrationsPath = fileURLToPath(
  new URL("../../src/database/migrations/", import.meta.url)
);

async function migrate(): Promise<void> {
  if (!pool) {
    throw new Error("DATABASE_URL não configurada.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      "SELECT pg_advisory_xact_lock(27001)"
    );

    await client.query(`
      CREATE TABLE IF NOT EXISTS public.schema_migrations (
        id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        filename TEXT NOT NULL UNIQUE,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      ALTER TABLE public.schema_migrations
        ENABLE ROW LEVEL SECURITY;
    `);

    const files = (await readdir(migrationsPath))
      .filter((file) => file.endsWith(".sql"))
      .sort();

    const result = await client.query(
      "SELECT filename FROM public.schema_migrations"
    );

    const executed = new Set<string>(
      result.rows.map((row) => row.filename)
    );

    for (const file of files) {
      if (executed.has(file)) {
        console.log(`[IGNORADA] ${file}`);
        continue;
      }

      const sql = await readFile(
        join(migrationsPath, file),
        "utf8"
      );

      await client.query(sql);

      await client.query(
        "INSERT INTO public.schema_migrations (filename) VALUES ($1)",
        [file]
      );

      console.log(`[EXECUTADA] ${file}`);
    }

    await client.query("COMMIT");

    console.log("Migrations concluídas com sucesso!");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

migrate()
  .catch((error) => {
    console.error("Erro ao executar migrations:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool?.end();
  });