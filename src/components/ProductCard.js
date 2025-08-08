import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
const handleBuyNow = () => {
  localStorage.setItem('buyNowProduct', JSON.stringify(product));
  navigate('/bill');
};


  const handleAddToCart = () => {
    addToCart(product);
    navigate('/location'); // Redirect after adding to cart
  };

  return (
    <div style={styles.card}>
      <img
        src={product.image || 'https://via.placeholder.com/150'}
        alt={product.name}
        style={styles.image}
      />
      <h3 style={styles.name}>{product.name}</h3>
      <p style={styles.category}>Category: <span>{product.category}</span></p>
      <p style={styles.price}>₹{product.price}</p>
      <button onClick={handleAddToCart} style={styles.button}>
        Add to Cart
      </button>
      <button onClick={handleBuyNow} style={styles.buyButton}>
        Buy Now
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '16px',
    margin: '12px',
    width: '250px',
    backgroundColor: '#fff',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    transition: 'transform 0.2s',
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  name: {
    fontSize: '18px',
    margin: '8px 0',
    color: '#333',
  },
  category: {
    fontSize: '14px',
    color: '#777',
    marginBottom: '4px',
  },
  price: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: '10px',
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '15px',
    marginRight: '10px',
  },
  buyButton: {
    padding: '10px 16px',
    backgroundColor: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '15px',
  },
};

export default ProductCard;
