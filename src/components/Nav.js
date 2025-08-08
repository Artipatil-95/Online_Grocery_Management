// src/components/Nav.js

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Nav = () => {
  const { user, logout } = useAuth();
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    clearCart();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🛒Adhya Grocery</h2>
      <div style={styles.links}>
        <NavLink to="/" style={styles.link}>Home</NavLink>
        {user && (
          <>
            <NavLink to="/cart" style={styles.link}>
              🛒Cart
              {cartItems.length > 0 && <span style={styles.cartCount}>{cartItems.length}</span>}
            </NavLink>
            {/* <NavLink to="/checkout" style={styles.link}>Checkout</NavLink> */}
          </>
        )}
        {!user ? (
          <>
            <NavLink to="/login" style={styles.link}>Login</NavLink>
            <NavLink to="/register" style={styles.link}>Register</NavLink>
          </>
        ) : (
          <>
            <span style={styles.user}>👤 {user.name}</span>
            {/* <NavLink to="/order-history" style={styles.link}>📜 History</NavLink> */}
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'blue',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    color: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  logo: {
    margin: 0,
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500',
    position: 'relative',
  },
  cartCount: {
    marginLeft: '5px',
    backgroundColor: 'red',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 8px',
    fontSize: '12px',
  },
  user: {
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: '#e63946',
    border: 'none',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Nav;
