export interface Chapter {
  id: number;
  storyId: number;
  number: number;
  title: string;
  createdAt: Date;
}

export interface Page {
  id: number;
  chapterId: number;
  pageNumber: number;
  imageUrl: string;
  createdAt: Date;
}

export interface ChapterWithPages extends Chapter {
  pages: Page[];
}