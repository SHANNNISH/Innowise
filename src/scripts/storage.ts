import type { Book } from "./types";

const STORAGE_KEY = "library_favorites";

export function loadFavorites(): Book[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Book[]) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: Book[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}
