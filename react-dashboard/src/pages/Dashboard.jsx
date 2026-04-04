import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../services/api";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setFilteredProducts(data);
    });
  }, []);

  function handleChange(value) {
    setSearchText(value);

    if (value.trim() === "") {
      setSuggestions([]);
      setFilteredProducts(products);
      return;
    }

    const suggestionList = products.filter(p =>
      p.title.toLowerCase().startsWith(value.toLowerCase())
    );

    setSuggestions(suggestionList);
  }

  function handleSelect(product) {
    setSearchText(product.title);
    setFilteredProducts([product]);
    setSuggestions([]);
  }

  function handleSearch() {
    const results = products.filter(p =>
      p.title.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredProducts(results);
    setSuggestions([]); // clear suggestions after search
  }

  // Allow pressing Enter to trigger search
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <div className="container">
      <h1>Product Dashboard</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Search product..."
          value={searchText}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Search</button>

        {suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map(p => (
              <div
                key={p.id}
                className="suggestionItem"
                onClick={() => handleSelect(p)}
              >
                <img src={p.image} alt={p.title} />
                {p.title}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))
        ) : (
          <p className="no-results">❌ No products found</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
