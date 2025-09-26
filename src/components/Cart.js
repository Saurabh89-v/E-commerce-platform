import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../App.css';

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>Your Cart</h2>
        <p>No items in cart.</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.map((item, index) => (
        <div className="cart-item" key={index}>
          <div className="cart-item-name">{item.name}</div>
          <div className="cart-item-price">₹{item.price}</div>
          <button 
            className="remove-btn" 
            onClick={() => removeFromCart(item)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
