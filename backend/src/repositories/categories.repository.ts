import { pool } from "../database/connection.js";
import type { Category } from "../types/story.types.js";

export async function findAllCategories(): Promise<Category[]> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const result = await pool.query<Category>(`
    SELECT
      id,
      name,
      slug
    FROM public.categories
    ORDER BY name ASC;
  `);

  return result.rows;
}