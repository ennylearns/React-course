import { useState } from "react";
import { formatMoney } from "../../utils/money";
import axios from "axios";

function CartItemDetails({ cartItem, deleteCartItem, loadCartData }) {
  const [ isUpdatingQuantity, setIsUpdatingQuantity ] = useState(false);
  const [ quantity, setQuantity ] = useState(1);

  const updatingQuantity = () => {
    setIsUpdatingQuantity(prev => !prev);
    console.log(isUpdatingQuantity);
  }

  const getNewQuantity = (event) => {
    setQuantity(event.target.value);
  }

  const updateQuantity = async () => {
    const numQuantity = Number(quantity);
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: numQuantity
    })
    await loadCartData();
    setIsUpdatingQuantity(false);
  }

  const updateByKeyPress = async (event) => {
    if (event.key === 'Enter') {
      await updateQuantity();
    } else if (event.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setIsUpdatingQuantity(false);
    }
  }

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
            {isUpdatingQuantity
              ? <input 
                  type="text" 
                  value={quantity} 
                  className="update-quantity" 
                  onChange={getNewQuantity}
                  onKeyDown={updateByKeyPress} 
                />
              : <span className="quantity-label">{cartItem.quantity}</span>
            }
          </span>
          <span 
            className="update-quantity-link link-primary" 
            onClick={isUpdatingQuantity 
                      ? updateQuantity
                      : updatingQuantity
                    }
          >
            Update
          </span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
}

export default CartItemDetails;
