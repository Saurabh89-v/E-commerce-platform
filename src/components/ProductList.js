import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../App.css';

const products = [
  { _id: '1', name: 'T-shirt', price: 299 },
  { _id: '2', name: 'Shoes', price: 999 },
  { _id: '3', name: 'Cap', price: 149 },
  { _id: '4', name: 'Jeans', price: 1200 },
  { _id: '5', name: 'Jacket', price: 2500 },
];

function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-list">
      <h2>Products</h2>
      {products.map((product) => (
        <div className="product-item" key={product._id}>
          <div className="product-info">
            <div>
              <div className="product-name">{product.name}</div>
              <div className="product-price">₹{product.price}</div>
            </div>
          </div>
          <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
