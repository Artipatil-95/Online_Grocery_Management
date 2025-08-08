import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CombinedPage = () => {
  const { cartItems, removeFromCart, incrementQuantity, decrementQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const [coords, setCoords] = useState({ lat: null, lon: null });
  const [address, setAddress] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [selectedMode, setSelectedMode] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const getTotal = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lon: longitude });

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          setAddress(data.display_name);
          setManualAddress(data.display_name);
        } catch (err) {
          alert('Unable to fetch address. Try entering manually.');
        }
      },
      () => alert('Location access denied.')
    );
  };

  const handleSaveLocation = async () => {
    const userId = localStorage.getItem('userId');
    const finalAddress = manualAddress || address;

    if (!userId || !finalAddress) {
      alert('Please enter or detect an address and login.');
      return;
    }

    try {
      await axios.put(`http://localhost:8080/api/users/${userId}/location`, {
        address: finalAddress,
        latitude: coords.lat,
        longitude: coords.lon,
      });

      localStorage.setItem('userAddress', finalAddress);
      alert('📍 Address saved successfully!');
    } catch (err) {
      alert('❌ Failed to save address.');
    }
  };

  const handlePlaceOrder = async () => {
    const userId = localStorage.getItem('userId');
    const userAddress = localStorage.getItem('userAddress');

    if (!userId || !userAddress) {
      setSubmitError('Please complete all steps before placing the order.');
      return;
    }

    if (!selectedMode) {
      setSubmitError('Select a payment method.');
      return;
    }

    if (cartItems.length === 0) {
      setSubmitError('Your cart is empty.');
      return;
    }

    const payload = {
      user: { id: parseInt(userId) },
      address: userAddress,
      paymentMode: selectedMode,
      items: cartItems.map(item => ({
        product: { id: item.product?.id || item.id },
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      await axios.post('http://localhost:8080/orders/place', payload);
      setPaymentSuccess(true);
      clearCart();
      setSubmitError('');
    } catch (err) {
      setSubmitError('❌ Order placement failed.');
    }
  };

  return (
    <div className="container my-5 p-4 bg-white shadow rounded">
      <h2 className="mb-4">🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} className="border-bottom py-2 d-flex justify-content-between align-items-center">
              <div>
                <strong>{item.name}</strong> - ₹{item.price} × {item.quantity}
              </div>
              <div>
                <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => decrementQuantity(item.id)}>-</button>
                <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => incrementQuantity(item.id)}>+</button>
                <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <p className="fw-bold mt-3">Total: ₹{getTotal()}</p>
        </>
      )}

      <div className="mt-5">
        <h4>📍 Delivery Location</h4>
        <button className="btn btn-primary my-2" onClick={handleGetLocation}>
          Detect Location
        </button>
        {address && <p className="text-success">Detected: {address}</p>}
        <textarea
          className="form-control"
          placeholder="Or manually enter address"
          rows={3}
          value={manualAddress}
          onChange={(e) => setManualAddress(e.target.value)}
        />
        <button className="btn btn-success mt-2" onClick={handleSaveLocation}>
          Save Address
        </button>
      </div>

      <div className="mt-5">
        <h4>💳 Payment Method</h4>
        <div className="form-check">
          <input className="form-check-input" type="radio" name="payment" value="COD" checked={selectedMode === 'COD'} onChange={(e) => setSelectedMode(e.target.value)} />
          <label className="form-check-label">Cash on Delivery</label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="radio" name="payment" value="CARD" checked={selectedMode === 'CARD'} onChange={(e) => setSelectedMode(e.target.value)} />
          <label className="form-check-label">Card</label>
        </div>
        <div className="form-check mb-3">
          <input className="form-check-input" type="radio" name="payment" value="UPI" checked={selectedMode === 'UPI'} onChange={(e) => setSelectedMode(e.target.value)} />
          <label className="form-check-label">UPI</label>
        </div>
        <button className="btn btn-warning" onClick={handlePlaceOrder}>
          Confirm & Pay
        </button>
      </div>

      {submitError && <p className="text-danger mt-3">{submitError}</p>}
      {paymentSuccess && (
        <div className="alert alert-success mt-3">
          <h5>✅ Order placed successfully!</h5>
          <button className="btn btn-link" onClick={() => navigate('/')}>Go to Home</button>
          {/* <button className="btn btn-link" onClick={() => navigate('/order-history')}>View Order History</button> */}
        </div>
      )}
    </div>
  );
};

export default CombinedPage;
