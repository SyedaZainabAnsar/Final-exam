export default function BookCard({ book, onToggle, onEdit, onDelete }) {
  return (
    <div className="card">
      <div>
        <h3>{book.title}</h3>
        <p>{book.author}, {book.publishedYear}</p>
        <p className="note">{book.genre}. {book.isAvailable ? "Available" : "Issued"}</p>
      </div>
      <div className="actions">
        <button onClick={() => onToggle(book)}>{book.isAvailable ? "Issue" : "Return"}</button>
        <button className="ghost" onClick={() => onEdit(book)}>Edit</button>
        <button className="danger" onClick={() => onDelete(book)}>Delete</button>
      </div>
    </div>
  );
}
