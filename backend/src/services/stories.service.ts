import { findAllStories } from "../repositories/stories.repository.js";
import type { Story } from "../types/story.types.js";

export async function listStories(): Promise<Story[]> {
  return findAllStories();
}