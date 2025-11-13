import axios from "axios";
import Product from "./Product";

function ProductsGrid({ products, loadCartData }) {
  window.axios = axios;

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
