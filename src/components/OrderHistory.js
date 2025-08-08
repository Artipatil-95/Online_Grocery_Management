import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/orders/user/${user.id}`,
          { signal: controller.signal }
        );
        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Error fetching orders:', err);
          setError('Failed to load your order history.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    return () => controller.abort();
  }, [user?.id]);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;

  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '25px' }}>
        🧾 Order History {user ? `for ${user.name}` : ''}
      </h2>

      {!user ? (
        <p style={{ textAlign: 'center' }}>Please log in to view your order history.</p>
      ) : orders.length === 0 ? (
        <p style={{ textAlign: 'center' }}>You have not placed any orders yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {orders.map((order) => (
            <li
              key={order.id}
              style={{
                border: '1px solid #ddd',
                marginBottom: '15px',
                padding: '20px',
                borderRadius: '10px',
                backgroundColor: '#f9f9f9',
              }}
            >
              <p><strong>🆔 Order ID:</strong> {order.id}</p>
              <p><strong>📦 Status:</strong> {order.status || 'Pending'}</p>
              <p><strong>🕒 Ordered On:</strong> {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'N/A'}</p>
              <p><strong>💰 Total:</strong> ₹{(order.totalAmount || 0).toFixed(2)}</p>

              {order.items?.length > 0 && (
                <div style={{ marginTop: '10px' }}>
                  <p><strong>🛍️ Products:</strong></p>
                  <ul style={{ marginLeft: '20px' }}>
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.product?.name || 'Unknown Product'} × {item.quantity} = ₹
                        {(item.product?.price ? item.product.price * item.quantity : 0).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderHistory;
