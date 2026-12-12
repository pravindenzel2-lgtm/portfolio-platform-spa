function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <span className="search-icon">⌕</span>

        <input
          type="search"
          placeholder="Search projects by name, category or technology..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search projects"
        />

        <span className="search-shortcut">SEARCH</span>
      </div>
    </div>
  )
}

export default SearchBar
