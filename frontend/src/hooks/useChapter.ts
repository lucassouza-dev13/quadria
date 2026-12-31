import { useQuery } from '@tanstack/react-query'
import { fetchChapter } from '../api/chapters.api'

export function useChapter(slug: string, number: number) {
  return useQuery({
    queryKey: ['stories', slug, 'chapters', number],
    queryFn: ({ signal }) => fetchChapter(slug, number, signal),
    enabled:
      Boolean(slug) &&
      Number.isInteger(number) &&
      number > 0 &&
      number <= 2147483647,
  })
}