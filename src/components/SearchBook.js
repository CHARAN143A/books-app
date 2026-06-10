function SearchBook({
  search,
  setSearch,
}) {
  return (
    <input
      className="search"
      placeholder="Search Books..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
}

export default SearchBook;