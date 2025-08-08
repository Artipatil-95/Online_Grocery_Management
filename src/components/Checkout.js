// import React, { useState } from 'react';
// import { useCart } from '../context/CartContext';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import PaymentMode from './PaymentMode'; // ✅ Import PaymentMode component

// function Checkout() {
//   const { cartItems, clearCart } = useCart();
//   const navigate = useNavigate();
//   const [paymentMode, setPaymentMode] = useState(''); // ✅ Store selected mode

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handlePlaceOrder = async () => {
//     const userId = localStorage.getItem('userId');
//     const address = localStorage.getItem('userAddress');

//     if (!address) {
//       alert('Please set your delivery location before placing the order.');
//       navigate('/location');
//       return;
//     }

//     if (!paymentMode) {
//       alert('Please select a payment mode.');
//       return;
//     }

//     const orderData = {
//       userId: userId,
//       address: address,
//       paymentMode: paymentMode, // ✅ Include payment mode
//       totalAmount: totalAmount,
//       items: cartItems.map((item) => ({
//         productId: item.id,
//         quantity: item.quantity,
//       })),
//     };

//     const summary = {
//       items: [...cartItems],
//       totalAmount,
//       address,
//       paymentMode,
//     };

//     try {
//       // Uncomment when backend endpoint is ready:
//       // await axios.post('http://localhost:8080/api/orders', orderData);

//       localStorage.setItem('orderSummary', JSON.stringify(summary));
//       clearCart();
//       navigate('/payment');
//     } catch (err) {
//       console.error('Order failed:', err);
//       alert('Failed to place order.');
//     }
//   };

//   const handleGoToHistory = () => {
//     navigate('/order-history');
//   };

//   return (
//     <div style={styles.container}>
//       <h2>🛒 Checkout</h2>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty.</p>
//       ) : (
//         <>
//           <ul>
//             {cartItems.map((item, index) => (
//               <li key={index}>
//                 <strong>{item.name}</strong> × {item.quantity} = ₹{item.price * item.quantity}
//               </li>
//             ))}
//           </ul>
//           <h3>Total: ₹{totalAmount}</h3>
//           <p><strong>Delivery Address:</strong> {localStorage.getItem('userAddress')}</p>

//           {/* ✅ Add PaymentMode component */}
//           <PaymentMode onPaymentModeSelected={setPaymentMode} />

//           <button onClick={handlePlaceOrder} style={styles.button}>
//             Place Order
//           </button>
//         </>
//       )}

//       <button onClick={handleGoToHistory} style={styles.historyButton}>
//         View Order History
//       </button>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     maxWidth: '600px',
//     margin: '30px auto',
//     padding: '20px',
//     backgroundColor: '#ffffff',
//     boxShadow: '0 0 10px rgba(0,0,0,0.1)',
//     borderRadius: '10px',
//     fontFamily: 'Arial',
//   },
//   button: {
//     backgroundColor: '#28a745',
//     color: '#fff',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '16px',
//     marginRight: '10px',
//     marginTop: '10px',
//   },
//   historyButton: {
//     backgroundColor: '#007bff',
//     color: '#fff',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '16px',
//     marginTop: '10px',
//   },
// };

// export default Checkout;
