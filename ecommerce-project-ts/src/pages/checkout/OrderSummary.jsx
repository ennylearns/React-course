import axios from "axios";
import DeliveryOptions from "./DeliveryOptions";
import CartItemDetails from "./CartItemDetails";
import DeliveryDate from "./DeliveryDate";


function OrderSummary({ cartItems, deliveryOptions, loadCartData }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cartItems.map((cartItem) => {
          const deleteCartItem = async () => {
            await axios.delete(`/api/cart-items/${cartItem.productId}`);
            await loadCartData();
          }

          return (
            <div key={cartItem.id} className="cart-item-container">
              <DeliveryDate cartItem={cartItem} deliveryOptions={deliveryOptions} />

              <div className="cart-item-details-grid">
                <CartItemDetails cartItem={cartItem} deleteCartItem={deleteCartItem} loadCartData={loadCartData} />

              <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCartData={loadCartData} />
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default OrderSummary;
