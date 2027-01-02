import { apiFetch } from './client'
import type {
  Story,
  StoryFilters,
  StoriesResponse,
} from '../types/story.types'

interface StoryResponse {
  data: Story
}

export function fetchStories(
  filters: StoryFilters = {},
  signal?: AbortSignal
) {
  const params = new URLSearchParams()

  if (filters.search?.trim()) {
    params.set('search', filters.search.trim())
  }

  if (filters.category) {
    params.set('category', filters.category)
  }

  if (filters.status) {
    params.set('status', filters.status)
  }

  if (filters.sort) {
    params.set('sort', filters.sort)
  }

  if (filters.page !== undefined) {
    params.set('page', String(filters.page))
  }

  if (filters.limit !== undefined) {
    params.set('limit', String(filters.limit))
  }

  const query = params.toString()

  return apiFetch<StoriesResponse>(
    query ? `/stories?${query}` : '/stories',
    { signal }
  )
}

export function fetchStory(
  slug: string,
  signal?: AbortSignal
) {
  return apiFetch<StoryResponse>(
    `/stories/${encodeURIComponent(slug)}`,
    { signal }
  )
}