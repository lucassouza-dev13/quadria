export type StoryStatus = "ongoing" | "completed";

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Story {
  id: number;
  slug: string;
  title: string;
  author: string;
  coverUrl: string;
  synopsis: string;
  status: StoryStatus;
  categories: Category[];
  createdAt: Date;
  updatedAt: Date;
}
export type StorySort =
  | "recent"
  | "oldest"
  | "title"
  | "title-desc";

export interface StoryFilters {
  search?: string;
  category?: string;
  status?: StoryStatus;
  sort: StorySort;
  page: number;
  limit: number;
}

export interface PaginatedStories {
  data: Story[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}