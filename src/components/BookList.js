import BookCard from "./BookCard";

function BookList({
  books,
  deleteBook,
  editBook,
}) {
  return (
    <div className="books-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          deleteBook={deleteBook}
          editBook={editBook}
        />
      ))}
    </div>
  );
}

export default BookList;