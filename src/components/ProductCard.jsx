function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Prix : {product.price} DH</p>
    </div>
  );
}

export default ProductCard;