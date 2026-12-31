import { useQuery } from '@tanstack/react-query'
import { fetchStories } from '../api/stories.api'

export function useStories() {
  return useQuery({
    queryKey: ['stories'],
    queryFn: ({ signal }) => fetchStories(signal),
  })
}