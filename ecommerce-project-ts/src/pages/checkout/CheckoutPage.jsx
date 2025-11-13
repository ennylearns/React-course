import { useState, useEffect } from "react";
import axios from "axios";
import "./CheckoutPage.css";
import CheckoutHeader from "./CheckoutHeader";
import OrderSummary from "./orderSummary";
import PaymentSummary from "./PaymentSummary";


function CheckoutPage({ cartItems, loadCartData }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const getDeliveryOptionsData = async () => {
      let response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime");
      setDeliveryOptions(response.data);

    }
       
    getDeliveryOptionsData();
  }, [cartItems]);

  useEffect(() => {
    const getPaymentsummary = async () => {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    }

    getPaymentsummary();
  }, [cartItems])

  let totalQuantity = 0;
  cartItems.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return (
    <>
      <title>Checkout</title>
      <link rel="icon" href="/cart-favicon.png" />
      <CheckoutHeader cartQuantity={totalQuantity} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cartItems={cartItems}
            deliveryOptions={deliveryOptions}
            loadCartData={loadCartData}
          />
         
          <PaymentSummary paymentSummary={paymentSummary} loadCartData={loadCartData} />
          
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
