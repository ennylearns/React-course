import { Route, Routes } from "react-router";
import axios from "axios";
import { useState, useEffect } from "react";
import HomePage from "./pages/home/HomePage.jsx";
import CheckoutPage from "./pages/checkout/CheckoutPage.jsx";
import OrdersPage from "./pages/orders/OrdersPage.jsx";
import TrackingPage from "./pages/TrackingPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const loadCartData = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCartItems(response.data);
  };

  useEffect(() => {
    loadCartData();
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<HomePage cartItems={cartItems} loadCartData={loadCartData} />} />
        <Route
          path="/checkout"
          element={<CheckoutPage cartItems={cartItems} loadCartData={loadCartData} />}
        />
        <Route path="/orders" element={<OrdersPage cartItems={cartItems} loadCartData={loadCartData} />} />
        <Route
          path="/tracking/:orderId/:productId"
          element={<TrackingPage cartItems={cartItems} />}
        />
        <Route path="*" element={<NotFoundPage cartItems={cartItems} />} />
      </Routes>
    </>
  );
}

export default App;
