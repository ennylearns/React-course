import { Route, Routes } from 'react-router'
import axios from 'axios';
import { useState, useEffect } from 'react';
import HomePage from './pages/home/HomePage.jsx'
import CheckoutPage from './pages/checkout/CheckoutPage.jsx'
import OrdersPage from './pages/orders/OrdersPage.jsx'
import TrackingPage from './pages/TrackingPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    
    axios.get("/api/cart-items?expand=product")
    .then((response) => {
      setCartItems(response.data);
    });
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<HomePage cartItems={cartItems}  />} />
        <Route path='/checkout' element={<CheckoutPage cartItems={cartItems}  />} />
        <Route path='/orders' element={<OrdersPage cartItems={cartItems} />} />
        <Route path='/tracking/:orderId/:productId' element={<TrackingPage cartItems={cartItems} />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
