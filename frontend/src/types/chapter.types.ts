export interface Chapter {
  id: number
  storyId: number
  number: number
  title: string
  createdAt: string
}

export interface Page {
  id: number
  chapterId: number
  pageNumber: number
  imageUrl: string
  createdAt: string
}

export interface ChapterWithPages extends Chapter {
  pages: Page[]
}

export interface ChaptersResponse {
  data: Chapter[]
  total: number
}

export interface ChapterResponse {
  data: ChapterWithPages
}