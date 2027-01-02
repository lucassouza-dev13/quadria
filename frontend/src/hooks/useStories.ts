import { useQuery } from '@tanstack/react-query'
import { fetchStories } from '../api/stories.api'
import type { StoryFilters } from '../types/story.types'

export function useStories(filters: StoryFilters = {}) {
  return useQuery({
    queryKey: ['stories', filters],
    queryFn: ({ signal }) => fetchStories(filters, signal),
  })
}