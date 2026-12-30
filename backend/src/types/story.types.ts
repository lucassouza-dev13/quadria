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