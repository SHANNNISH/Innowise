import { loadFavorites } from "./storage.js";

export const state = {
  books: [],
  favoriteBooks: loadFavorites(),
};
