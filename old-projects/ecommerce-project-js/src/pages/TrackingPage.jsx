import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import './TrackingPage.css';
import dayjs from 'dayjs';

function TrackingPage({ cartItems }) {
  const { orderId, productId } = useParams();
  const [order, setOrder ] = useState(null);

  useEffect(() => {
    const getTrackingData = async () => {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`);
      setOrder(response.data);

    }

    getTrackingData();
  }, [orderId]);

  if (!order) { return (null); }

  const orderProduct = order.products.find((p) => p.productId.toString() === productId);

  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = totalDeliveryTimeMs * 0.3;
  const deliveryProgressPercentage = Math.min((timePassedMs / totalDeliveryTimeMs) * 100, 100);

  const isPreparing = deliveryProgressPercentage < 33;
  const isShipped = deliveryProgressPercentage >= 33 && deliveryProgressPercentage < 100;
  const isDelivered = deliveryProgressPercentage === 100;
  

  return (
    <>
      <link rel="icon"  href="/tracking-favicon.png" />
      <title>Tracking</title>
      <Header cartItems={cartItems} />

      <div className="tracking-page">
        <div className="order-tracking">
          <a className="back-to-orders-link link-primary" href="/orders">
            View all orders
          </a>

          <div className="delivery-date">Arriving on {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}</div>

          <div className="product-info">
            {orderProduct.product.name}
          </div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img
            className="product-image"
            src={orderProduct.product.image}
          />

          <div className="progress-labels-container">
            <div className={`progress-label  ${isPreparing && 'current-status'}`} >Preparing</div>
            <div className={`progress-label ${isShipped && 'current-status'}`} >Shipped</div>
            <div className={`progress-label ${isDelivered && 'current-status'}`}>Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${deliveryProgressPercentage}%` }}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrackingPage;
