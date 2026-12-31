import type { Request, Response } from "express";

import { listCategories } from "../services/categories.service.js";

export async function getCategories(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const categories = await listCategories();

    res.status(200).json({
      data: categories,
      total: categories.length,
    });
  } catch (error) {
    console.error("Erro ao listar categorias:", error);

    res.status(500).json({
      error: "Não foi possível listar as categorias",
    });
  }
}