import React, { useEffect, useState } from 'react';
import { getToken } from '../utils/auth';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const token = getToken();
      const res = await fetch('http://localhost:5000/api/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Render product list, provide admin options to add/edit/delete */}
      {products.map(product => (
        <div key={product._id}>{product.name}</div>
      ))}
    </div>
  );
};

export default AdminDashboard;
