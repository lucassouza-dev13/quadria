import {
  findChaptersByStorySlug,
  findChapterByStorySlugAndNumber,
} from "../repositories/chapters.repository.js";

import { findStoryBySlug } from "../repositories/stories.repository.js";

import type {
  Chapter,
  ChapterWithPages,
} from "../types/chapter.types.js";

export async function listChapters(
  slug: string
): Promise<Chapter[] | null> {
  const story = await findStoryBySlug(slug);

  if (!story) {
    return null;
  }

  return findChaptersByStorySlug(slug);
}

export async function getChapter(
  slug: string,
  number: number
): Promise<ChapterWithPages | null> {
  return findChapterByStorySlugAndNumber(slug, number);
}