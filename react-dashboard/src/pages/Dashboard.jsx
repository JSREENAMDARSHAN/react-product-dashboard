import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
 
function Dashboard() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);
 
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchText.toLowerCase())
  );
 
  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
 
  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Product Dashboard</h2>
 
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />
 
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
 
export default Dashboard;
 