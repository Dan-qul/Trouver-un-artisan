function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Rechercher un artisan..."
      />
      <button>Rechercher</button>
    </div>
  );
}

export default SearchBar;