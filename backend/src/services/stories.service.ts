import {
  findAllStories,
  findStoryBySlug,
} from "../repositories/stories.repository.js";

import type { Story } from "../types/story.types.js";

export async function listStories(): Promise<Story[]> {
  return findAllStories();
}

export async function getStoryBySlug(
  slug: string
): Promise<Story | null> {
  return findStoryBySlug(slug);
}