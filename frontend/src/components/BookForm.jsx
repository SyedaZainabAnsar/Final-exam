import { useState } from "react";

const empty = { title: "", author: "", genre: "", publishedYear: "" };

export default function BookForm({ book, onSave, onCancel }) {
  const [form, setForm] = useState(book || empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const year = Number(form.publishedYear);
    if (!form.title.trim() || !form.author.trim() || !form.genre.trim()) {
      return setError("Title, author and genre are required");
    }
    if (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear()) {
      return setError("Enter a valid published year");
    }
    setError("");
    setSaving(true);
    const { title, author, genre } = form;
    const ok = await onSave({ title, author, genre, publishedYear: year });
    setSaving(false);
    if (ok && !book) setForm(empty);
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{book ? "Edit book" : "Add a book"}</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <input name="author" placeholder="Author" value={form.author} onChange={change} />
      <input name="genre" placeholder="Genre" value={form.genre} onChange={change} />
      <input name="publishedYear" type="number" placeholder="Published year" value={form.publishedYear} onChange={change} />
      {error && <p className="error">{error}</p>}
      <div>
        <button disabled={saving}>{saving ? "Saving…" : book ? "Save changes" : "Add book"}</button>
        {book && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
