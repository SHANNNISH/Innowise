import { loadFavorites } from "./storage";
import type { AppState } from "./types";

export const state: AppState = {
  books: [],
  favoriteBooks: loadFavorites(),
};
