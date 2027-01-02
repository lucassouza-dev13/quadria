import { pool } from "../database/connection.js";
import type {
  Story,
  StoryFilters,
  PaginatedStories,
} from "../types/story.types.js";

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
export async function findPaginatedStories(
  filters: StoryFilters
): Promise<PaginatedStories> {
  if (!pool) {
    throw new Error("Conexão com o banco de dados indisponível");
  }

  const conditions: string[] = [];
  const values: (string | number)[] = [];

  const { search, category, status, sort, page, limit } = filters;

  // Busca por título ou autor, ignorando acentos
if (search) {
  values.push(`%${search}%`);

  conditions.push(`
    (
      public.unaccent(s.title)
        ILIKE public.unaccent($${values.length}::text)
      OR public.unaccent(s.author)
        ILIKE public.unaccent($${values.length}::text)
    )
  `);
}

  // Filtro por categoria
  if (category) {
    values.push(category);

    conditions.push(`
      EXISTS (
        SELECT 1
        FROM public.story_categories sc_filter
        INNER JOIN public.categories c_filter
          ON c_filter.id = sc_filter.category_id
        WHERE sc_filter.story_id = s.id
          AND c_filter.slug = $${values.length}
      )
    `);
  }

  // Filtro por status
  if (status) {
    values.push(status);
    conditions.push(`s.status = $${values.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  // Ordenação
  const orderBy = {
  recent: "s.created_at DESC, s.id DESC",
  oldest: "s.created_at ASC, s.id ASC",
  title: "s.title ASC, s.id ASC",
  "title-desc": "s.title DESC, s.id DESC",
}[sort];

  // Total de obras que correspondem aos filtros
  const countResult = await pool.query<{ total: string }>(
    `
      SELECT COUNT(*) AS total
      FROM public.stories s
      ${whereClause};
    `,
    values
  );

  const total = Number(countResult.rows[0]?.total ?? 0);

  // Paginação
  const offset = (page - 1) * limit;

  const paginationValues = [...values, limit, offset];

  const result = await pool.query<Story>(
    `
      ${storySelect}
      ${whereClause}
      GROUP BY s.id
      ORDER BY ${orderBy}
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2};
    `,
    paginationValues
  );

  return {
    data: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}