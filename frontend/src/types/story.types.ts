export type StoryStatus = 'ongoing' | 'completed'

export type StorySort =
  | 'recent'
  | 'oldest'
  | 'title'
  | 'title-desc'

export interface Category {
  id: number
  name: string
  slug: string
}

export interface Story {
  id: number
  slug: string
  title: string
  author: string
  coverUrl: string
  synopsis: string
  status: StoryStatus
  categories: Category[]
  createdAt: string
  updatedAt: string
}

export interface StoryFilters {
  search?: string
  category?: string
  status?: StoryStatus
  sort?: StorySort
  page?: number
  limit?: number
}

export interface StoriesResponse {
  data: Story[]
  total: number
  page: number
  limit: number
  totalPages: number
}