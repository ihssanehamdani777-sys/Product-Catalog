import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop HP",
      description: "Ordinateur portable HP",
      price: 4500
    },
    {
      id: 2,
      name: "Samsung Galaxy",
      description: "Smartphone Samsung",
      price: 2500
    },
    {
      id: 3,
      name: "Casque Bluetooth",
      description: "Casque sans fil",
      price: 350
    },
    {
      id: 4,
      name: "Souris Logitech",
      description: "Souris sans fil",
      price: 150
    }
  ];

  return (
    <section className="product-list">
      <h2>Notre Catalogue</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;