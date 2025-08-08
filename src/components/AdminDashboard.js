import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: ''
  });
  const [message, setMessage] = useState('');

  const api =  'http://localhost:8080/api/admin';


  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${api}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${api}/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price) {
      setMessage('All fields are required.');
      return;
    }

    try {
      await axios.post(`${api}/products`, newProduct);
      setMessage('Product added successfully.');
      setNewProduct({ name: '', category: '', price: '' });
      fetchProducts();
    } catch (err) {
      console.error('Error adding product:', err);
      setMessage('Failed to add product.');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`${api}/products/${id}`);
      setMessage('Product deleted.');
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      setMessage('Failed to delete product.');
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await axios.put(`${api}/orders/${orderId}/status?status=${status}`);
      setMessage('Order status updated.');
      fetchOrders();
    } catch (err) {
      console.error('Error updating status:', err);
      setMessage('Failed to update order status.');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>

      {message && (
        <div className="alert alert-info text-center" role="alert">
          {message}
        </div>
      )}

      {/* ➕ Add Product */}
      <div className="card mb-4">
        <div className="card-header">Add Product</div>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-3">
              <input
                type="text"
                placeholder="Name"
                className="form-control"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                placeholder="Category"
                className="form-control"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                placeholder="Price"
                className="form-control"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-success w-100" onClick={handleAddProduct}>
                Add Product
              </button>
            </div>
          </div>

          {/* ✅ Product Display */}
          <ul className="list-group list-group-flush mt-4">
            {products.map((p) => (
              <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{p.name}</strong><br />
                  Category: {p.category} <br />
                  Price: ₹{p.price}
                </div>
                <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 📄 Order Management */}
      <div className="card">
        <div className="card-header">Order History</div>
        <div className="card-body table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Total</th>
                <th>Status</th>
                <th>Change Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>₹{order.totalAmount}</td>
                  <td>{order.status}</td>
                  <td>
                    <select
                      className="form-select"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
