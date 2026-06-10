import { useEffect, useState } from "react";
import "./App.css";

import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import SearchBook from "./components/SearchBook";

import { supabase } from "./supabase";

function App() {
  const [books, setBooks] = useState(
    []
  );

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

const [editingBook, setEditingBook] =
  useState(null);

async function fetchBooks() { 
  const { data, error } =
    await supabase
      .from("books")
      .select("*")
      .order("id", {
        ascending: false,
      });

  console.log(data);
  console.log(error);

  if (!error) {
    setBooks(data);
  }
}

  async function addBook(book) {
    const { error } =
      await supabase
        .from("books")
        .insert([book]);

    if (error) {
      console.log(error);
      return;
    }

    fetchBooks();
  }

  async function deleteBook(id) {
    const { error } =
      await supabase
        .from("books") 
        .delete()
        .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    fetchBooks();
  }

 
  function editBook(book) {
  setEditingBook(book);
}

async function updateBook(book) {
  const { error } =
    await supabase
      .from("books")
      .update({
        title: book.title,
        author: book.author,
        description: book.description,
      })
      .eq("id", book.id);

  if (error) {
    console.log(error);
    return;
  }

  setEditingBook(null);
  fetchBooks();
}

  const filteredBooks =
    books.filter((book) =>
      book.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="container">
      <h1>
        📚 React Books App
      </h1>

      <SearchBook
        search={search}
        setSearch={setSearch}
      />

      <AddBook
  addBook={addBook}
  editingBook={editingBook}
  updateBook={updateBook}
/>

      <BookList
  books={filteredBooks}
  deleteBook={deleteBook}
  editBook={editBook}
/>
    </div>
  );
}

export default App;