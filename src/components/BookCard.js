function BookCard({
  book,
  deleteBook,
  editBook,
}) {
  return (
    <div className="card">
      <h2>{book.title}</h2>

      <h4>{book.author}</h4>

      <p>{book.description}</p>
      
<div className="button-group">
  <button
    onClick={() => editBook(book)}
  >
    Edit
  </button>

  <button
    onClick={() =>
      deleteBook(book.id)
    }
  >
    Delete
  </button>
</div>
    </div>
  );
}

export default BookCard;