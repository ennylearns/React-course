import axios from 'axios';
import { useState, useEffect } from 'react';
import Header from "../../components/Header";
import "./HomePage.css";
import ProductsGrid from './ProductsGrid';



function HomePage({ cartItems }) {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const getProductsData = async () => {
      const response = await axios.get("/api/products/");
      setProducts(response.data);
    }
   
    getProductsData();
  }, []); // empty dependency array

  return (
    <>
      <link rel="icon" href="/home-favicon.png" />
      <title>Ecommerce Project</title>
      <Header cartItems={cartItems} />

      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}

export default HomePage;
