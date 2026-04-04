function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{ padding: "8px", width: "100%", marginBottom: "16px" }}
    />
  );
}
 
export default SearchBar;