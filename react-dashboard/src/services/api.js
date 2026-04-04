export async function fetchProducts() {
 
const response = await fetch("https://dummyjson.com/products?limit=20");
 
if (!response.ok) {
    throw new Error("API Error");
}
 
const data = await response.json();
 
return data.products.map(product => ({
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price,
    image: product.thumbnail
}));
 
}