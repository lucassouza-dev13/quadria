import { apiFetch } from './client'
import type {
  ChaptersResponse,
  ChapterResponse,
} from '../types/chapter.types'

export function fetchChapters(
  slug: string,
  signal?: AbortSignal
) {
  return apiFetch<ChaptersResponse>(
    `/stories/${encodeURIComponent(slug)}/chapters`,
    { signal }
  )
}

export function fetchChapter(
  slug: string,
  number: number,
  signal?: AbortSignal
) {
  return apiFetch<ChapterResponse>(
    `/stories/${encodeURIComponent(slug)}/chapters/${number}`,
    { signal }
  )
}