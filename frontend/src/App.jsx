import { useState, useEffect } from "react";
import { getBooks, createBook, updateBook, deleteBook } from "./api.js";
import Header from "./components/Header.jsx";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((e) => setError("Could not load books: " + e.message))
      .finally(() => setLoading(false));
  }, []);

  // runs an API call, shows any error, returns true on success
  async function run(action) {
    try {
      setError("");
      await action();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  const replace = (saved) => setBooks((list) => list.map((b) => (b.id === saved.id ? saved : b)));

  const save = (data) =>
    run(async () => {
      if (editing) {
        replace(await updateBook(editing.id, data));
        setEditing(null);
      } else {
        const created = await createBook(data);
        setBooks((list) => [...list, created]);
      }
    });

  const toggle = (book) =>
    run(async () => replace(await updateBook(book.id, { isAvailable: !book.isAvailable })));

  const remove = (book) => {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    run(async () => {
      await deleteBook(book.id);
      setBooks((list) => list.filter((b) => b.id !== book.id));
      if (editing?.id === book.id) setEditing(null);
    });
  };

  const genres = ["All", ...new Set(books.map((b) => b.genre))];
  const activeGenre = genres.includes(genre) ? genre : "All";
  const shown = books.filter(
    (b) =>
      (activeGenre === "All" || b.genre === activeGenre) &&
      b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <Header available={books.filter((b) => b.isAvailable).length} />
      <BookForm key={editing?.id ?? "new"} book={editing} onSave={save} onCancel={() => setEditing(null)} />
      <div className="filters">
        <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={activeGenre} onChange={(e) => setGenre(e.target.value)}>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="note">Loading…</p>
      ) : (
        <BookList books={shown} onToggle={toggle} onDelete={remove}
          onEdit={(b) => { setEditing(b); window.scrollTo(0, 0); }} />
      )}
    </div>
  );
}
