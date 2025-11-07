import Product from "./Product";

function ProductsGrid({ products, loadCartData }) {
  

  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product key={product.id} product={product} loadCartData={loadCartData} />
        );
      })}
    </div>
  );
}

export default ProductsGrid;
