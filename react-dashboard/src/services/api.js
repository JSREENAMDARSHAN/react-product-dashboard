export async function fetchProducts() {
  const response = await fetch("http://localhost:8080/products");
  if (!response.ok) {
    throw new Error("API Error");
  }
  return response.json();
}