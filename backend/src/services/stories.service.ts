import {
  findPaginatedStories,
  findStoryBySlug,
} from "../repositories/stories.repository.js";

import type {
  Story,
  StoryFilters,
  PaginatedStories,
} from "../types/story.types.js";

export async function listStories(
  filters: StoryFilters = {
    sort: "recent",
    page: 1,
    limit: 12,
  }
): Promise<PaginatedStories> {
  return findPaginatedStories(filters);
}

export async function getStoryBySlug(
  slug: string
): Promise<Story | null> {
  return findStoryBySlug(slug);
}