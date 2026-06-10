import {
  useState,
  useEffect,
} from "react";

function AddBook({
  addBook,
  editingBook,
  updateBook,
}) {
  const [title, setTitle] =
    useState("");

  const [author, setAuthor] =
    useState("");

  const [description, setDescription] =
    useState("");

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setDescription(
        editingBook.description
      );
    }
  }, [editingBook]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title ||
      !author ||
      !description
    )
      return;

    if (editingBook) {
      updateBook({
        id: editingBook.id,
        title,
        author,
        description,
      });
    } else {
      addBook({
        title,
        author,
        description,
      });
    }

    setTitle("");
    setAuthor("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) =>
          setAuthor(e.target.value)
        }
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
      />

      <button type="submit">
        {editingBook
          ? "Update Book"
          : "Add Book"}
      </button>
    </form>
  );
}

export default AddBook;