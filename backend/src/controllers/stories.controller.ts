import type { Request, Response } from "express";

import {
  listStories,
  getStoryBySlug,
} from "../services/stories.service.js";

export async function getStories(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const stories = await listStories();

    res.status(200).json({
      data: stories,
      total: stories.length,
    });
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