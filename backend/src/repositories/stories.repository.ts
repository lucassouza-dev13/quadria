import { pool } from "../database/connection.js";
import type { Story } from "../types/story.types.js";

const storySelect = `
  SELECT
    s.id,
    s.slug,
    s.title,
    s.author,
    s.cover_url AS "coverUrl",
    s.synopsis,
    s.status,
    s.created_at AS "createdAt",
    s.updated_at AS "updatedAt",
    COALESCE(
      json_agg(
        json_build_object(
          'id', c.id,
          'name', c.name,
          'slug', c.slug
        ) ORDER BY c.name
      ) FILTER (WHERE c.id IS NOT NULL),
      '[]'::json
    ) AS categories
  FROM public.stories s
  LEFT JOIN public.story_categories sc
    ON sc.story_id = s.id
  LEFT JOIN public.categories c
    ON c.id = sc.category_id
`;

export async function findAllStories(): Promise<Story[]> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const result = await pool.query<Story>(`
    ${storySelect}
    GROUP BY s.id
    ORDER BY s.created_at DESC, s.id DESC;
  `);

  return result.rows;
}

export async function findStoryBySlug(
  slug: string
): Promise<Story | null> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const result = await pool.query<Story>(
    `
      ${storySelect}
      WHERE s.slug = $1
      GROUP BY s.id;
    `,
    [slug]
  );

  return result.rows[0] ?? null;
}