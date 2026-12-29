import { pool } from "./connection.js";
import { categories, stories } from "./seeds/catalog.js";

async function seed() {
  if (!pool) {
    throw new Error("DATABASE_URL não configurada.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    console.log("Iniciando seed do Quadria...");

    const categoryIds = new Map<string, number>();

    // 1. Categorias
    for (const category of categories) {
      const result = await client.query<{ id: number }>(
        `
        INSERT INTO public.categories (name, slug)
        VALUES ($1, $2)
        ON CONFLICT (slug)
        DO UPDATE SET name = EXCLUDED.name
        RETURNING id
        `,
        [category.name, category.slug],
      );

      categoryIds.set(category.slug, result.rows[0]!.id);
    }

    console.log("Categorias processadas.");

    // 2. Obras
    for (const story of stories) {
      const storyResult = await client.query<{ id: number }>(
        `
        INSERT INTO public.stories (
          slug,
          title,
          author,
          cover_url,
          synopsis,
          status
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (slug)
        DO UPDATE SET
          title = EXCLUDED.title,
          author = EXCLUDED.author,
          cover_url = EXCLUDED.cover_url,
          synopsis = EXCLUDED.synopsis,
          status = EXCLUDED.status,
          updated_at = NOW()
        RETURNING id
        `,
        [
          story.slug,
          story.title,
          story.author,
          story.coverUrl,
          story.synopsis,
          story.status,
        ],
      );

      const storyId = storyResult.rows[0]!.id;
      const categoryId = categoryIds.get(story.categorySlug);

      if (categoryId === undefined) {
        throw new Error(
          `Categoria não encontrada: ${story.categorySlug}`,
        );
      }

      // 3. Relacionamento entre obra e categoria
      await client.query(
        `
        INSERT INTO public.story_categories (
          story_id,
          category_id
        )
        VALUES ($1, $2)
        ON CONFLICT (story_id, category_id)
        DO NOTHING
        `,
        [storyId, categoryId],
      );

      // 4. Capítulos
      for (const chapter of story.chapters) {
        const chapterResult = await client.query<{ id: number }>(
          `
          INSERT INTO public.chapters (
            story_id,
            number,
            title
          )
          VALUES ($1, $2, $3)
          ON CONFLICT (story_id, number)
          DO UPDATE SET title = EXCLUDED.title
          RETURNING id
          `,
          [storyId, chapter.number, chapter.title],
        );

        const chapterId = chapterResult.rows[0]!.id;

        // 5. Páginas
        for (const [index, imageUrl] of (
          chapter.pages ?? []
        ).entries()) {
          await client.query(
            `
            INSERT INTO public.pages (
              chapter_id,
              page_number,
              image_url
            )
            VALUES ($1, $2, $3)
            ON CONFLICT (chapter_id, page_number)
            DO UPDATE SET image_url = EXCLUDED.image_url
            `,
            [chapterId, index + 1, imageUrl],
          );
        }
      }

      console.log(`Obra processada: ${story.title}`);
    }

    await client.query("COMMIT");

    console.log("Seed realizado com sucesso!");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

seed()
  .catch((error) => {
    console.error("Erro ao executar o seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool?.end();
  });