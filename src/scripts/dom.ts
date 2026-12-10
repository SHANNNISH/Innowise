export const dom = {
  searchForm: document.querySelector<HTMLFormElement>("#search-form")!,
  searchInput: document.querySelector<HTMLInputElement>("#search-input")!,
  searchButton: document.querySelector<HTMLButtonElement>(
    ".search-form__button",
  )!,
  booksContainer: document.querySelector<HTMLElement>("#results-container")!,
  favoritesContainer: document.querySelector<HTMLElement>(
    "#favorites-container",
  )!,
  favoritesCount: document.querySelector<HTMLElement>("#favorites-count")!,
};
