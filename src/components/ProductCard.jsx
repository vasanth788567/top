export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating}</p>
    </div>
  );
}
