function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "12px",
      marginBottom: "10px",
      display: "flex",
      gap: "12px"
    }}>
      <img
        src={product.image}
        alt={product.title}
        width="80"
        height="80"
      />
      <div>
        <h4>{product.title}</h4>
        <p>₹ {product.price}</p>
      </div>
    </div>
  );
}
 
export default ProductCard;
 