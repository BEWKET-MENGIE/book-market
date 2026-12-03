
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000/api"
).replace(/\/+$/, "");

async function request(path) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Cannot connect to the bookstore API. Start the backend and check VITE_API_URL.",
      );
    }

    throw error;
  }

  const responseText = await response.text();
  let result;

  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      if (!response.ok) {
        throw new Error(
          `Book request failed (${response.status}); the backend returned a non-JSON response.`,
        );
      }

      throw new Error("The book catalog returned invalid data.");
    }
  } else {
    if (!response.ok) {
      throw new Error(
        `Book request failed (${response.status}). Make sure the backend is running.`,
      );
    }

    throw new Error("The book catalog returned an empty response.");
  }

  if (!response.ok) {
    throw new Error(
      result.message || `Book request failed: ${response.status}`,
    );
  }

  return result;
}

export async function getBooks() {
  const result = await request("/books");

  if (!Array.isArray(result.data)) {
    throw new Error("The book catalog response is invalid.");
  }

  return result.data.map((book) => {
    const physicalPrice =
      book.physicalPrice === null ? null : Number(book.physicalPrice);
    const digitalPrice =
      book.digitalPrice === null ? null : Number(book.digitalPrice);
    const format = physicalPrice !== null ? "PHYSICAL" : "DIGITAL";

    return {
      ...book,
      image: book.coverImage,
      category: book.category?.name ?? "Uncategorized",
      price: physicalPrice ?? digitalPrice,
      stock: Number(book.stockQuantity),
      format,
    };
  });
}

export async function getBookById(id) {
  if (!id) {
    throw new Error("A book ID is required.");
  }

  return request(`/books/${encodeURIComponent(id)}`);
}

export async function searchBooks(query) {
  const params = new URLSearchParams({ search: query });
  return request(`/books?${params.toString()}`);
}

export async function getBooksByCategory(category) {
  const params = new URLSearchParams({ category });
  return request(`/books?${params.toString()}`);
}
