import { findAllCategories } from "../repositories/categories.repository.js";
import type { Category } from "../types/story.types.js";

export async function listCategories(): Promise<Category[]> {
  return findAllCategories();
}