import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [message, setMessage] = useState('');

  const { addToCart, cartItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        let errorMsg = 'Failed to load products.';
        if (err.response?.data?.message) {
          errorMsg = err.response.data.message;
        } else if (err.message) {
          errorMsg = err.message;
        }
        setFetchError(errorMsg);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    if (!user) {
      alert('You must register or log in to add items to cart.');
      navigate('/login');
      return;
    }
    addToCart(product);
    setMessage(`Added to cart! Total items: ${cartItems.length + 1}`);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleBuyNow = (product) => {
    if (!user) {
      alert('You must register or log in to buy items.');
      navigate('/login');
      return;
    }
    addToCart(product);
    navigate('/payment');
  };

  return (
    <div
      style={{
        backgroundImage: `url('/Image/1.jpeg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        padding: '40px 20px'
      }}
    >
      <div className="container text-center text-white bg-dark bg-opacity-75 rounded p-4">
        <h2 className="mb-4">🛒 Available Grocery Products</h2>

        {message && (
          <div className="alert alert-success mt-2 mx-auto" style={{ maxWidth: '400px' }}>
            {message}
          </div>
        )}

        {loading ? (
          <p>Loading products...</p>
        ) : fetchError ? (
          <p className="text-danger">{fetchError}</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="row justify-content-center">
            {products.map(product => (
              <div className="col-md-3 mb-4" key={product.id}>
                <div
                  className="card h-100 shadow-lg"
                  style={{
                    backgroundColor: '#e0f7fa', // faint blue
                    borderRadius: '15px',
                    border: '1px solid #b2ebf2'
                  }}
                >
                  <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">Category: {product.category}</p>
                    <p className="card-text">Price: ₹{product.price}</p>
                    <button
                      className="btn btn-outline-success me-2"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                    {/* <button
                      className="btn btn-outline-primary"
                      onClick={() => handleBuyNow(product)}
                    >
                      Buy Now
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
