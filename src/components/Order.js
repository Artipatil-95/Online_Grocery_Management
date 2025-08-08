// src/components/Order.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const userStr = localStorage.getItem('user');
const user = userStr ? JSON.parse(userStr) : null;

const Order = () => {
  const [orders, setOrders] = useState([]);
useEffect(() => {
  if (user?.id) {
    axios.get(`http://localhost:8080/order-history/user/${user.id}`)
      .then(res => {
        setOrders(res.data); // ✅ Should be history records, not raw orders
      })
      .catch(err => console.error("Failed to fetch orders:", err));
  }
}, [user]);


  return (
    <div style={styles.container}>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div>
          {orders.map((order, index) => (
            <div key={index} style={styles.orderBox}>
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Date:</strong> {new Date(order.orderTime || order.orderDate).toLocaleString()}</p>
              <p><strong>Items:</strong></p>
              <ul>
                {order.items?.map((item, idx) => (
                  <li key={idx}>
                    {item.product?.name} - Quantity: {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial'
  },
  orderBox: {
    border: '1px solid #ccc',
    padding: '15px',
    marginBottom: '15px',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9'
  }
};

export default Order;
