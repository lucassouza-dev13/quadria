import { apiFetch } from './client'
import type { Category } from '../types/story.types'

interface CategoriesResponse {
  data: Category[]
  total: number
}

export function fetchCategories(signal?: AbortSignal) {
  return apiFetch<CategoriesResponse>('/categories', { signal })
}