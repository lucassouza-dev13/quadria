import type { Request, Response } from "express";

import {
  listStories,
  getStoryBySlug,
} from "../services/stories.service.js";

import { storyFiltersSchema } from "../schemas/story.schema.js";

export async function getStories(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const validation = storyFiltersSchema.safeParse(req.query);

    if (!validation.success) {
      res.status(400).json({
        error: "Parâmetros de consulta inválidos",
        details: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });

      return;
    }

    const stories = await listStories(validation.data);

    res.status(200).json(stories);
  } catch (error) {
    console.error("Erro ao listar obras:", error);

    res.status(500).json({
      error: "Não foi possível listar as obras",
    });
  }
}

export async function getStory(
  req: Request<{ slug: string }>,
  res: Response
): Promise<void> {
  try {
    const { slug } = req.params;

    const story = await getStoryBySlug(slug);

    if (!story) {
      res.status(404).json({
        error: "Obra não encontrada",
      });

      return;
    }

    res.status(200).json({
      data: story,
    });
  } catch (error) {
    console.error("Erro ao buscar obra:", error);

    res.status(500).json({
      error: "Não foi possível buscar a obra",
    });
  }
}