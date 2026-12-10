import { state } from "./state.js";
import { dom } from "./dom.js";
import { searchBooks } from "./api.js";
import { saveFavorites } from "./storage.js";
import {
  renderBooks,
  renderFavorites,
  renderLoader,
  renderMessage,
} from "./render.js";

function toggleFavorite(bookId) {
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

async function handleSearch(event) {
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

function handleFavoriteClick(event) {
  const button = event.target.closest('[data-action="toggle-favorite"]');
  if (!button) return;

  const bookElement = button.closest("[data-id]");
  if (!bookElement) return;

  toggleFavorite(bookElement.dataset.id);
}

function init() {
  renderFavorites(state.favoriteBooks);
  renderMessage("Enter a book title or author above to start searching.");

  dom.searchForm.addEventListener("submit", handleSearch);
  dom.booksContainer.addEventListener("click", handleFavoriteClick);
  dom.favoritesContainer.addEventListener("click", handleFavoriteClick);
}

init();
