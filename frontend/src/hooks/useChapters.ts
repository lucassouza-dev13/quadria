import { useQuery } from '@tanstack/react-query'
import { fetchChapters } from '../api/chapters.api'

export function useChapters(slug: string) {
  return useQuery({
    queryKey: ['stories', slug, 'chapters'],
    queryFn: ({ signal }) => fetchChapters(slug, signal),
    enabled: Boolean(slug),
  })
}