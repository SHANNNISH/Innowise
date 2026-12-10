export interface Book {
  id: string;
  title: string;
  author: string;
  year: number | string;
  coverId: number | null;
}

export interface OpenLibraryDoc {
  key: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface OpenLibraryResponse {
  docs?: OpenLibraryDoc[];
}

export interface AppState {
  books: Book[];
  favoriteBooks: Book[];
}
