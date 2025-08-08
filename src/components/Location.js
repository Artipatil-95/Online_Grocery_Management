// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Location = () => {
//   const [coords, setCoords] = useState({ lat: null, lon: null });
//   const [address, setAddress] = useState('');
//   const [manualAddress, setManualAddress] = useState('');
//   const navigate = useNavigate(); // ✅ Must be declared here

//   const handleGetLocation = () => {
//     if (!navigator.geolocation) {
//       alert('Geolocation not supported by your browser.');
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const { latitude, longitude } = position.coords;
//         setCoords({ lat: latitude, lon: longitude });

//         try {
//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//           );
//           const data = await res.json();
//           setAddress(data.display_name);
//           setManualAddress(data.display_name);
//         } catch (err) {
//           console.error('Reverse geocoding failed:', err);
//           alert('Unable to fetch address. Try entering manually.');
//         }
//       },
//       (err) => {
//         console.error(err);
//         alert('Location access denied.');
//       }
//     );
//   };

//   const handleSaveLocation = async () => {
//     const finalAddress = manualAddress || address;
//     if (!finalAddress) {
//       alert('Please enter or detect an address.');
//       return;
//     }

//     const userId = localStorage.getItem('userId');
//     if (!userId) {
//       alert('User not logged in.');
//       return;
//     }

//     try {
//       await axios.put(`http://localhost:8080/api/users/${userId}/location`, {
//         address: finalAddress,
//         latitude: coords.lat,
//         longitude: coords.lon,
//       });

//       localStorage.setItem('userAddress', finalAddress);
//       alert('📍 Location saved successfully to backend!');
//       navigate('/payment'); // ✅ Navigation after save
//     } catch (error) {
//       console.error('Error saving location:', error);
//       alert('Failed to save location');
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>📍 Set Your Delivery Location</h2>

//       <button onClick={handleGetLocation} style={styles.button}>
//         Detect Current Location
//       </button>

//       {address && (
//         <p style={{ margin: '10px 0', color: 'green' }}>
//           Detected Address: <strong>{address}</strong>
//         </p>
//       )}

//       <textarea
//         rows="3"
//         style={styles.textarea}
//         placeholder="Or manually enter/edit your address"
//         value={manualAddress}
//         onChange={(e) => setManualAddress(e.target.value)}
//       />

//       <button onClick={handleSaveLocation} style={styles.saveButton}>
//         ✅ Save Address
//       </button>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     maxWidth: '600px',
//     margin: '40px auto',
//     padding: '25px',
//     border: '1px solid #ddd',
//     borderRadius: '10px',
//     textAlign: 'center',
//     backgroundColor: '#f8f9fa',
//     fontFamily: 'Arial, sans-serif',
//   },
//   button: {
//     padding: '10px 18px',
//     fontSize: '16px',
//     backgroundColor: '#007bff',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   saveButton: {
//     marginTop: '12px',
//     padding: '10px 18px',
//     fontSize: '16px',
//     backgroundColor: '#28a745',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   textarea: {
//     width: '100%',
//     padding: '10px',
//     marginTop: '15px',
//     borderRadius: '5px',
//     border: '1px solid #ccc',
//   },
// };

// export default Location;
