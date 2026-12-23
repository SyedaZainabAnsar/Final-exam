import BookCard from "./BookCard.jsx";

export default function BookList({ books, ...actions }) {
  if (books.length === 0) return <p className="note">No books found.</p>;
  return (
    <div className="list">
      {books.map((b) => <BookCard key={b.id} book={b} {...actions} />)}
    </div>
  );
}
