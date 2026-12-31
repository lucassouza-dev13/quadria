import type { Request, Response } from "express";

import {
  listChapters,
  getChapter,
} from "../services/chapters.service.js";

export async function getChapters(
  req: Request<{ slug: string }>,
  res: Response
): Promise<void> {
  try {
    const { slug } = req.params;

    const chapters = await listChapters(slug);

    if (!chapters) {
      res.status(404).json({
        error: "Obra não encontrada",
      });

      return;
    }

    res.status(200).json({
      data: chapters,
      total: chapters.length,
    });
  } catch (error) {
    console.error("Erro ao listar capítulos:", error);

    res.status(500).json({
      error: "Não foi possível listar os capítulos",
    });
  }
}

export async function getChapterDetails(
  req: Request<{ slug: string; number: string }>,
  res: Response
): Promise<void> {
  try {
    const { slug, number } = req.params;

    const chapterNumber = Number(number);

    if (
      !/^[0-9]+$/.test(number) ||
      !Number.isInteger(chapterNumber) ||
      chapterNumber <= 0 ||
      chapterNumber > 2147483647
    ) {
      res.status(400).json({
        error: "Número de capítulo inválido",
      });

      return;
    }

    const chapter = await getChapter(slug, chapterNumber);

    if (!chapter) {
      res.status(404).json({
        error: "Capítulo não encontrado",
      });

      return;
    }

    res.status(200).json({
      data: chapter,
    });
  } catch (error) {
    console.error("Erro ao buscar capítulo:", error);

    res.status(500).json({
      error: "Não foi possível buscar o capítulo",
    });
  }
}