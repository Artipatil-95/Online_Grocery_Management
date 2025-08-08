import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


const Bill = () => {
  const location = useLocation();
  const navigate = useNavigate();
const product = JSON.parse(localStorage.getItem('buyNowProduct'));
  const address = localStorage.getItem('userAddress');

  if (!product) {
    return <p>No product data available. Please go back and try again.</p>;
  }

  const total = product.price * 1; // Always 1 quantity for "Buy Now"

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🧾 Order Bill</h2>
      <div style={styles.billBox}>
        <p><strong>Product Name:</strong> {product.name}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Quantity:</strong> 1</p>
        <p><strong>Price:</strong> ₹{product.price}</p>
        <p><strong>Total:</strong> ₹{total}</p>
        <p><strong>Delivery Address:</strong> {address}</p>
      </div>

      <button onClick={handleGoHome} style={styles.button}>
        Go to Home
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '30px auto',
    padding: '20px',
    backgroundColor: '#ffffff',
    boxShadow: '0 0 12px rgba(0,0,0,0.15)',
    borderRadius: '10px',
    fontFamily: 'Arial',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  billBox: {
    fontSize: '16px',
    lineHeight: '1.8',
    borderTop: '1px solid #ccc',
    paddingTop: '10px',
  },
  button: {
    display: 'block',
    margin: '30px auto 0',
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default Bill;
