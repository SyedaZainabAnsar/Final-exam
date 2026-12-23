const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const getBooks = () => request("/api/books");
export const createBook = (book) => request("/api/books", { method: "POST", body: JSON.stringify(book) });
export const updateBook = (id, changes) =>
  request("/api/books/" + id, { method: "PATCH", body: JSON.stringify(changes) });
export const deleteBook = (id) => request("/api/books/" + id, { method: "DELETE" });
