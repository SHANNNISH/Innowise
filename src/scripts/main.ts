import { state } from "./state";
import { dom } from "./dom";
import { searchBooks } from "./api";
import { saveFavorites } from "./storage";
import {
  renderBooks,
  renderFavorites,
  renderLoader,
  renderMessage,
} from "./render";

function toggleFavorite(bookId: string): void {
  const exists = state.favoriteBooks.some((book) => book.id === bookId);

  if (exists) {
    state.favoriteBooks = state.favoriteBooks.filter(
      (book) => book.id !== bookId,
    );
  } else {
    const bookToAdd = state.books.find((book) => book.id === bookId);
    if (!bookToAdd) return;
    state.favoriteBooks = [...state.favoriteBooks, bookToAdd];
  }

  saveFavorites(state.favoriteBooks);
  if (state.books.length) {
    renderBooks(state.books);
  }
  renderFavorites(state.favoriteBooks);
}

async function handleSearch(event: SubmitEvent): Promise<void> {
  event.preventDefault();

  const query = dom.searchInput.value.trim();
  if (!query) {
    renderMessage("Please enter a book title or author.");
    return;
  }

  dom.searchButton.disabled = true;
  renderLoader();

  try {
    state.books = await searchBooks(query);
    renderBooks(state.books);
  } catch {
    renderMessage("Failed to load books. Please try again.");
  } finally {
    dom.searchButton.disabled = false;
  }
}

function handleFavoriteClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null;
  const button = target?.closest<HTMLButtonElement>(
    '[data-action="toggle-favorite"]',
  );
  if (!button) return;

  const bookElement = button.closest<HTMLElement>("[data-id]");
  const bookId = bookElement?.dataset.id;
  if (!bookId) return;

  toggleFavorite(bookId);
}

function init(): void {
  renderFavorites(state.favoriteBooks);
  renderMessage("Enter a book title or author above to start searching.");

  dom.searchForm.addEventListener("submit", handleSearch);
  dom.booksContainer.addEventListener("click", handleFavoriteClick);
  dom.favoritesContainer.addEventListener("click", handleFavoriteClick);
}

init();
