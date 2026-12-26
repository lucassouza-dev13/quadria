import { pool } from "./connection.js";

async function testConnection(): Promise<void> {
  if (!pool) {
    console.error("DATABASE_URL não configurada.");
    process.exitCode = 1;
    return;
  }

  try {
    const result = await pool.query(
      "SELECT NOW() AS current_time, current_database() AS database"
    );

    console.log("Conexão com PostgreSQL realizada com sucesso!");
    console.log(result.rows[0]);
  } catch (error) {
    console.error("Erro ao conectar com PostgreSQL:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

void testConnection();