// src/components/User.js
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const User = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const user = {
    name: "John Doe",
    email: "john.doe@example.com"
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }

    alert("Order placed successfully!");
    clearCart();
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Checkout Page</h2>

      {/* User Info */}
      <div style={styles.card}>
        <h3>User Details</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      {/* Checkout Summary */}
      <div style={styles.summary}>
        <h3>Order Summary</h3>
        {cartItems.map(item => (
          <div key={item.id} style={styles.item}>
            <span>{item.name} x {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <hr />
        <div style={styles.total}>
          <strong>Total:</strong>
          <strong>₹{totalAmount}</strong>
        </div>
        <button style={styles.button} onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#343a40',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    margin: '0 auto 30px auto',
    textAlign: 'left',
  },
  summary: {
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 0 8px rgba(0,0,0,0.1)',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '18px',
    marginTop: '10px',
  },
  button: {
    marginTop: '20px',
    width: '100%',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default User;
