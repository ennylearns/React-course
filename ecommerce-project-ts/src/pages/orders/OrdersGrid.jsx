import dayjs from "dayjs";
import axios from "axios";
import { Fragment } from "react";
import buyAgainImg from "../../assets/images/icons/buy-again.png";
import OrderHeader from "./OrderHeader";

function OrdersGrid({ orders, loadCartData }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        

        return (
          <div key={order.id} className="order-container">
            <OrderHeader order={order} />

            <div className="order-details-grid">
              {order.products.map((orderProduct) => {
                const addToCart = async () => {
                  await axios.post(`/api/cart-items/`, {
                    productId: orderProduct.product.id,
                    quantity: 1
                  })

                  await loadCartData();
                };
                return (
                  <Fragment key={orderProduct.product.id}>
                    <div className="product-image-container">
                      <img src={orderProduct.product.image} />
                    </div>

                    <div className="product-details">
                      <div className="product-name">
                        {orderProduct.product.name}
                      </div>
                      <div className="product-delivery-date">
                        Arriving on:
                        {dayjs(orderProduct.estimatedDeliveryTimeMs).format(
                          "MMMM D"
                        )}
                      </div>
                      <div className="product-quantity">
                        Quantity: {orderProduct.quantity}
                      </div>
                      <button className="buy-again-button button-primary">
                        <img className="buy-again-icon" src={buyAgainImg} />
                        <span className="buy-again-message" onClick={addToCart}>Add to Cart</span>
                      </button>
                    </div>

                    <div className="product-actions">
                      <a href={`/tracking/${order.id}/${orderProduct.productId}`}>
                        <button className="track-package-button button-secondary">
                          Track package
                        </button>
                      </a>
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default OrdersGrid;
