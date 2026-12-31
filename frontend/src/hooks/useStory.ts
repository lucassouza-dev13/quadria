import { useQuery } from '@tanstack/react-query'
import { fetchStory } from '../api/stories.api'

export function useStory(slug: string) {
  return useQuery({
    queryKey: ['stories', slug],
    queryFn: ({ signal }) => fetchStory(slug, signal),
    enabled: Boolean(slug),
  })
}