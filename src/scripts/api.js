import bookIcon from "../assets/book.svg";

const BASE_URL = "https://openlibrary.org/search.json";
const COVER_URL = "https://covers.openlibrary.org/b/id";

export function getCoverUrl(coverId, size = "M") {
  return coverId ? `${COVER_URL}/${coverId}-${size}.jpg` : bookIcon;
}

export async function searchBooks(query) {
  const params = new URLSearchParams({
    q: query,
    limit: 20,
  });

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();

  return (data.docs || []).map(
    ({ key, title, author_name, first_publish_year, cover_i }) => ({
      id: key,
      title: title || "Untitled",
      author: author_name ? author_name[0] : "Unknown author",
      year: first_publish_year || "",
      coverId: cover_i || null,
    }),
  );
}
