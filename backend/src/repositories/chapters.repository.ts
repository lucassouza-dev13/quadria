import { pool } from "../database/connection.js";

import type {
  Chapter,
  ChapterWithPages,
} from "../types/chapter.types.js";

export async function findChaptersByStorySlug(
  slug: string
): Promise<Chapter[]> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const result = await pool.query<Chapter>(
    `
      SELECT
        ch.id,
        ch.story_id AS "storyId",
        ch.number,
        ch.title,
        ch.created_at AS "createdAt"
      FROM public.chapters ch
      INNER JOIN public.stories s
        ON s.id = ch.story_id
      WHERE s.slug = $1
      ORDER BY ch.number ASC;
    `,
    [slug]
  );

  return result.rows;
}

export async function findChapterByStorySlugAndNumber(
  slug: string,
  number: number
): Promise<ChapterWithPages | null> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const result = await pool.query<ChapterWithPages>(
    `
      SELECT
        ch.id,
        ch.story_id AS "storyId",
        ch.number,
        ch.title,
        ch.created_at AS "createdAt",
        COALESCE(
          json_agg(
            json_build_object(
              'id', p.id,
              'chapterId', p.chapter_id,
              'pageNumber', p.page_number,
              'imageUrl', p.image_url,
              'createdAt', p.created_at
            ) ORDER BY p.page_number
          ) FILTER (WHERE p.id IS NOT NULL),
          '[]'::json
        ) AS pages
      FROM public.chapters ch
      INNER JOIN public.stories s
        ON s.id = ch.story_id
      LEFT JOIN public.pages p
        ON p.chapter_id = ch.id
      WHERE s.slug = $1
        AND ch.number = $2
      GROUP BY ch.id;
    `,
    [slug, number]
  );

  return result.rows[0] ?? null;
}