import { dom } from "./dom";
import { state } from "./state";
import { getCoverUrl } from "./api";
import type { Book } from "./types";

import heartIcon from "../assets/heart.svg";
import bookIcon from "../assets/book.svg";

export function renderLoader(): void {
  dom.booksContainer.innerHTML = `
    <div class="status-message">
      <div class="loader"></div>
      <p>Searching for books...</p>
    </div>
  `;
}

export function renderMessage(text: string): void {
  dom.booksContainer.innerHTML = `<p class="status-message">${text}</p>`;
}

function createBookCardMarkup(
  { id, title, author, year, coverId }: Book,
  isFavorite: boolean,
): string {
  const imageClass = coverId
    ? "book-card__image"
    : "book-card__image book-card__image--placeholder";

  return `
    <article class="book-card" data-id="${id}">
      <div class="book-card__cover">
        <img
          src="${getCoverUrl(coverId, "M")}"
          alt="${title}"
          class="${imageClass}"
          loading="lazy"
          onerror="this.onerror=null; this.src='${bookIcon}'; this.classList.add('book-card__image--placeholder');"
        >
        <button
          type="button"
          class="book-card__fav-btn ${isFavorite ? "is-active" : ""}"
          data-action="toggle-favorite"
          aria-label="${isFavorite ? "Remove from favorites" : "Add to favorites"}"
        >
          <img src="${heartIcon}" alt="" width="16" height="16">
        </button>
      </div>
      <div class="book-card__info">
        <h2 class="book-card__title">${title}</h2>
        <p class="book-card__author">${author}</p>
        ${year ? `<p class="book-card__year">${year}</p>` : ""}
      </div>
    </article>
  `;
}

function createFavoriteItemMarkup({
  id,
  title,
  author,
  year,
  coverId,
}: Book): string {
  return `
    <div class="favorite-item" data-id="${id}">
      <img
        src="${getCoverUrl(coverId, "S")}"
        alt="${title}"
        class="favorite-item__cover"
        onerror="this.onerror=null; this.src='${bookIcon}';"
      >
      <div class="favorite-item__info">
        <h3 class="favorite-item__title">${title}</h3>
        <p class="favorite-item__author">${author}</p>
        ${year ? `<p class="favorite-item__year">${year}</p>` : ""}
      </div>
      <button
        type="button"
        class="favorite-item__remove"
        data-action="toggle-favorite"
        aria-label="Remove ${title} from favorites"
      >
        <img src="${heartIcon}" alt="" width="16" height="16">
      </button>
    </div>
  `;
}

export function renderBooks(books: Book[]): void {
  if (!books.length) {
    renderMessage("No books found. Try another search query.");
    return;
  }

  const favoriteIds = new Set<string>(
    state.favoriteBooks.map((book) => book.id),
  );
  dom.booksContainer.innerHTML = books
    .map((book) => createBookCardMarkup(book, favoriteIds.has(book.id)))
    .join("");
}

export function renderFavorites(favorites: Book[]): void {
  const count = favorites.length;
  dom.favoritesCount.textContent = `${count} ${count === 1 ? "book" : "books"} saved`;

  if (!count) {
    dom.favoritesContainer.innerHTML =
      '<p class="favorites__empty">No favorite books yet.</p>';
    return;
  }

  dom.favoritesContainer.innerHTML = favorites
    .map(createFavoriteItemMarkup)
    .join("");
}
