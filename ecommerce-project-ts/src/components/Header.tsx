import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import './Header.css';
import logoWhiteImg from '../assets/images/logo-white.png';
import mobileLogoWhiteImg from '../assets/images/mobile-logo-white.png';
import cartIconImg from '../assets/images/icons/cart-icon.png';
import searchIconImg from '../assets/images/icons/search-icon.png';

type HeaderProps = {
  cartItems: {
    id: string,
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
}

function Header({ cartItems }: HeaderProps) {
 const [ searchParams ] = useSearchParams();
 const searchFromUrl = searchParams.get('search');

 const ifSearchFromUrl = searchFromUrl ? searchFromUrl : ''
 

  let totalQuantity = 0;
  cartItems.forEach((cartItem) => {
    totalQuantity += cartItem.quantity; 
  });

  const [ searchText, setSearchText ] = useState(ifSearchFromUrl);
  const navigate = useNavigate();

  const saveSearchText = (event: {
    target: {
      value: string
    }
  }) => {
    setSearchText(event.target.value);
  }

  const search = async () => {
    navigate(`/?search=${searchText}`);
  }

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={logoWhiteImg} />
          <img className="mobile-logo" src={mobileLogoWhiteImg} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input 
          className="search-bar" 
          type="text" placeholder="Search" 
          value={searchText}
          onChange={saveSearchText}
        />

        <button className="search-button" onClick={search}>
          <img className="search-icon" src={searchIconImg} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={cartIconImg} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}

export default Header;