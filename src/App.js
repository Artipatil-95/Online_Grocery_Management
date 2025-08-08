import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Login from './components/Login';
import Logout from './components/Logout';
import Register from './components/Register';
import Nav from './components/Nav';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import PaymentMode from './components/PaymentMode';
import Order from './components/Order';
import OrderHistory from './components/OrderHistory';
import Location from './components/Location';
import Bill from './components/Bill';
import OrderList from './components/OrderList';
import AdminDashboard from './components/AdminDashboard';


const App = () => {
  return (
    <Router>
      <div>

        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          {/* <Route path="/checkout" element={<Checkout />} /> ✅ uncommented */}
          <Route path="/payment" element={<PaymentMode />} />
          <Route path="/order" element={<Order />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/location" element={<Location />} />
          <Route path="/bill" element={<Bill />} />
          <Route path="/order-history" element={<OrderList />} />
          <Route path="/admin" element={<AdminDashboard />} />


        </Routes>
      </div>
    </Router>
  );
};

export default App;
