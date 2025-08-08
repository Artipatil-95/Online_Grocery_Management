import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrderList = () => {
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

  if (loading) return <p className="text-center">Loading...</p>;

  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div className="container mt-4" style={{ fontFamily: 'Arial, sans-serif' }}>
      <h3 className="text-center mb-4">
        🧾 Order History {user ? `for ${user.name}` : ''}
      </h3>

      {!user ? (
        <p className="text-center">Please log in to view your order history.</p>
      ) : orders.length === 0 ? (
        <p className="text-center">You have not placed any orders yet.</p>
      ) : (
        <div className="row">
          {orders.map((order) => (
            <div key={order.id} className="col-md-6 mb-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">🆔 Order ID: {order.id}</h5>
                  <p className="card-text">
                    <strong>📦 Status:</strong> {order.status || 'Pending'}<br />
                    <strong>🕒 Ordered On:</strong> {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'N/A'}<br />
                    <strong>💰 Total:</strong> ₹{(order.totalAmount || 0).toFixed(2)}
                  </p>

                  {order.items?.length > 0 && (
                    <>
                      <strong>🛍️ Products:</strong>
                      <ul className="ms-3">
                        {order.items.map((item, idx) => (
                          <li key={idx}>
                            {item.product?.name || 'Unknown Product'} × {item.quantity} = ₹
                            {(item.product?.price ? item.product.price * item.quantity : 0).toFixed(2)}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
