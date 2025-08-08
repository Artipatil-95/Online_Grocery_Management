// src/components/Logout.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear user data (localStorage or auth context)
    localStorage.removeItem('user');
    // Redirect to login or home
    navigate('/login');
  }, [navigate]);

  return <div>Logging out...</div>;
};

export default Logout;
