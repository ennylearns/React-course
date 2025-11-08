import axios from "axios";
import { useState, useEffect, Fragment } from "react";
import Header from "../../components/Header";
import "./OrdersPage.css";
import OrdersGrid from "./OrdersGrid";

function OrdersPage({ cartItems, loadCartData }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const getOrdersData = async ()=> {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    }
    
    getOrdersData();
  }, []);

  return (
    <>
      <link rel="icon" href="/orders-favicon.png" />
      <title>Orders</title>
      <Header cartItems={cartItems} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCartData={loadCartData} />
      </div>
    </>
  );
}

export default OrdersPage;
