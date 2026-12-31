import { apiFetch } from './client'
import type {
  Story,
  StoriesResponse,
} from '../types/story.types'

interface StoryResponse {
  data: Story
}

export function fetchStories(signal?: AbortSignal) {
  return apiFetch<StoriesResponse>('/stories', { signal })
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