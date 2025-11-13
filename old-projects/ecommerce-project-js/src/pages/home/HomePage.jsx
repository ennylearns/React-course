import axios from 'axios';
import { useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import Header from "../../components/Header";
import "./HomePage.css";
import ProductsGrid from './ProductsGrid';



function HomePage({ cartItems, loadCartData }) {
  const [ products, setProducts ] = useState([]);
  const [ searchParams ] = useSearchParams();
  const search = searchParams.get('search');
  
  useEffect(() => {
    const getProductsData = async () => {
      const response = search 
        ? await axios.get(`/api/products/?search=${search}`)
        : await axios.get('/api/products/')
      setProducts(response.data);
    }
   
    getProductsData();
  }, [search]); // empty dependency array

  return (
    <>
      <link rel="icon" href="/home-favicon.png" />
      <title>Ecommerce Project</title>
      <Header cartItems={cartItems} />

      <div className="home-page">
        <ProductsGrid products={products} loadCartData={loadCartData} />
      </div>
    </>
  );
}

export default HomePage;
