// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const PaymentMode = ({ onPaymentModeSelected, orderData }) => {
//   const [selectedMode, setSelectedMode] = useState('');
//   const [paymentSuccess, setPaymentSuccess] = useState(false);
//   const [submitSuccess, setSubmitSuccess] = useState(false);
//   const [submitError, setSubmitError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const mode = e.target.value;
//     setSelectedMode(mode);
//     if (typeof onPaymentModeSelected === 'function') {
//       onPaymentModeSelected(mode);
//     }
//   };

//   const handleSubmitPayment = async () => {
//     if (!selectedMode) {
//       alert('Please select a payment mode');
//       return;
//     }
// console.log(orderData);
//     const userId = localStorage.getItem('userId');
//     const userAddress = localStorage.getItem('userAddress');

//     if (!userId || !userAddress) {
//       setSubmitError('User information is missing. Please login again.');
//       return;
//     }

//     if (!orderData?.items || orderData.items.length === 0) {
//       setSubmitError('No order items found. Cannot place an empty order.');
//       return;
//     }

//     const payload = {
//       user: { id: parseInt(userId) },
//       address: userAddress,
//       paymentMode: selectedMode,
//       items: orderData.items.map(item => ({
//         product: { id: item.product?.id || item.id },
//         quantity: item.quantity,
//         price: item.price
//       }))
//     };

//     console.log("📦 Sending order data:", payload);

//     try {
       
//       const response = await axios.post('http://localhost:8080/orders/place', payload);
//       console.log("✅ Server response:", response.data);

//       setPaymentSuccess(true);
//       setSubmitSuccess(true);
//       setSubmitError('');
//     } catch (error) {
//       console.error("❌ Order submission failed:", error.response?.data || error.message);
//       setSubmitSuccess(false);
//       setSubmitError('Failed to submit payment. Try again.');
//     }
//   };

//   const handleGoHome = () => {
//     navigate('/');
//   };

//   const handleViewHistory = () => {
//     navigate('/order-history');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('userId');
//     localStorage.removeItem('userAddress');
//     navigate('/login');
//   };

//   return (
//     <div className="mt-4">
//       <h4>Select Payment Method</h4>

//       <div className="form-check">
//         <input
//           className="form-check-input"
//           type="radio"
//           name="paymentMode"
//           value="COD"
//           checked={selectedMode === 'COD'}
//           onChange={handleChange}
//           id="cod"
//         />
//         <label className="form-check-label" htmlFor="cod">
//           Cash on Delivery
//         </label>
//       </div>

//       <div className="form-check">
//         <input
//           className="form-check-input"
//           type="radio"
//           name="paymentMode"
//           value="CARD"
//           checked={selectedMode === 'CARD'}
//           onChange={handleChange}
//           id="card"
//         />
//         <label className="form-check-label" htmlFor="card">
//           Debit/Credit Card
//         </label>
//       </div>

//       <div className="form-check mb-3">
//         <input
//           className="form-check-input"
//           type="radio"
//           name="paymentMode"
//           value="UPI"
//           checked={selectedMode === 'UPI'}
//           onChange={handleChange}
//           id="upi"
//         />
//         <label className="form-check-label" htmlFor="upi">
//           UPI
//         </label>
//       </div>

//       <button
//         className="btn btn-success mb-3"
//         onClick={handleSubmitPayment}
//         disabled={!selectedMode}
//       >
//         Confirm & Pay
//       </button>

//       {submitSuccess && paymentSuccess && (
//         <div className="alert alert-success mt-3">
//           <h5>✅ Payment is successful!</h5>
//           <div className="d-flex flex-wrap gap-2 mt-3">
//             <button className="btn btn-primary" onClick={handleGoHome}>
//               Go to Home
//             </button>
//             <button className="btn btn-info" onClick={handleViewHistory}>
//               View Order History
//             </button>
//             <button className="btn btn-danger" onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>
//       )}

//       {submitError && (
//         <div className="alert alert-danger mt-2">{submitError}</div>
//       )}
//     </div>
//   );
// };

// export default PaymentMode;
