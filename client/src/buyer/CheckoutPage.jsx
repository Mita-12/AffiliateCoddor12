// import React, { useState, useEffect } from 'react';
// import swal from 'sweetalert';
// import axios from "axios";
// import Navbar from '../pages/Navbar';
// import { useNavigate, useParams } from 'react-router-dom';

// const CheckoutPage = () => {
//   const { id } = useParams();
//   console.log("User ID from URL:", id);
  
//   const userId = id;

//   const [paymentMethod, setPaymentMethod] = useState('credit-card');
//   const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });
//   const [bankDetails, setBankDetails] = useState({ accountHolder: '', accountNumber: '', ifscCode: '' });
//   const [upiId, setUpiId] = useState('');

//   const [cartItems, setCartItems] = useState([]);
//   const [totalPrice, setTotalPrice] = useState(0);

//   const [savedAddresses, setSavedAddresses] = useState([]);
//   const [selectedAddressId, setSelectedAddressId] = useState('');
//   const [useNewAddress, setUseNewAddress] = useState(false);
//   const [newAddress, setNewAddress] = useState({
//     street: '',
//     villageTown: '',
//     block: '',
//     district: '',
//     state: '',
//     country: '',
//     postalPin: ''
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
// const navigate = useNavigate();
//   const calculateTotal = (items) => items.reduce((sum, item) => sum + (item.product_price || item.price || 0), 0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           setError('Please login to continue');
//           setLoading(false);
//           return;
//         }

//         const headers = { Authorization: `Bearer ${token}` };

//         const cartRes = await axios.get('http://localhost:3000/api/cart', { headers });
//         if (cartRes.data.success) {
//           const items = cartRes.data.data.items.map(item => ({
//             ...item,
//             product_price: Number(item.product_price) || 0,
//             quantity: Number(item.quantity) || 1
//           }));
//           setCartItems(items);
//           setTotalPrice(calculateTotal(items));
//         }

//       //   const addressRes = await axios.get('http://localhost:3000/api/adress/get', { headers });
//       //   if (addressRes.data.success) {
//       //     setSavedAddresses(addressRes.data.data);
//       //     const defaultAddress = addressRes.data.data.find(addr => addr.is_default);
//       //     if (defaultAddress) setSelectedAddressId(defaultAddress.address_id);
//       //     console.log("Saved Addresses:", savedAddresses);
//       //   }
//       // } 

//       const addressRes = await axios.get('http://localhost:3000/api/adress/get', { headers });
//       if (addressRes.data.success) {
//         const addresses = addressRes.data.data;
//         setSavedAddresses(addresses);

//         const defaultAddress = addresses.find(addr => addr.is_default);
//         if (defaultAddress) {
//           setSelectedAddressId(defaultAddress.address_id);
//         }

      
//         console.log("Saved Addresses:", addresses);
//       }
//     }  catch (err) {
//         console.error('Fetch error:', err);
//         setError('Failed to load cart or addresses');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [userId]);

//   const handleSubmitNewAddress = async () => {
//     const requiredFields = ['villageTown', 'district', 'state', 'country', 'postalPin'];
//     const missing = requiredFields.filter(field => !newAddress[field]);
//     if (missing.length > 0) return swal("Error", "Please fill all required address fields", "warning");

//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return swal("Unauthorized", "Login first", "error");

//       const headers = { Authorization: `Bearer ${token}` };

//       const payload = {
//         user_id: userId,
//         street: newAddress.street,
//         village_town: newAddress.villageTown,
//         block: newAddress.block,
//         district: newAddress.district,
//         state: newAddress.state,
//         country: newAddress.country,
//         postal_pin: newAddress.postalPin,
//       };

//       const res = await axios.post('http://localhost:3000/api/adress/create', payload, { headers });

//       if (res.data.success) {
//         swal("Success", "Address saved successfully!", "success");
//         const newAddr = res.data.data;
//         setSavedAddresses(prev => [...prev, newAddr]);
//         setSelectedAddressId(newAddr.address_id);
//         setUseNewAddress(false);
//         setNewAddress({
//           street: '',
//           villageTown: '',
//           block: '',
//           district: '',
//           state: '',
//           country: '',
//           postalPin: ''
//         });
//       } else {
//         swal("Error", res.data.message || "Failed to save address", "error");
//       }
//     } catch (err) {
//       console.error('Address Save Error:', err);
//       swal("Error", err.response?.data?.message || "Server error", "error");
//     }
//   };

//   const handleOrderSubmit = async () => {
//     if (!userId) return swal("Error", "User ID missing", "error");

//     if (paymentMethod === 'credit-card') {
//       const { name, number, expiry, cvv } = cardDetails;
//       if (!name || !number || !expiry || !cvv)
//         return swal("Incomplete", "Fill in all card details", "warning");
//     } else if (paymentMethod === 'bank-transfer') {
//       const { accountHolder, accountNumber, ifscCode } = bankDetails;
//       if (!accountHolder || !accountNumber || !ifscCode)
//         return swal("Incomplete", "Fill in all bank details", "warning");
//     } else if (paymentMethod === 'upi' && !upiId) {
//       return swal("Incomplete", "Enter your UPI ID", "warning");
//     }

//     if (!useNewAddress && !selectedAddressId) {
//       return swal("Missing Address", "Select or submit an address", "warning");
//     }

//     const orderPayload = {
//       userId,
//       cartItems: cartItems.map(item => ({
//         productId: item.productId || item.product_id || item.id,
//         price: item.product_price || item.price
//       })),
//       totalAmount: totalPrice,
//       paymentMethod,
//       shippingAddress: { addressId: selectedAddressId }
//     };

//     try {
//       const res = await axios.post('http://localhost:3000/api/order/create', orderPayload);
//       if (res.data.success) {
//         swal("Success", "Order placed successfully!", "success");
//         navigate(`/buyerprofile/${id}/download`); 
//         setCartItems([]);
//       } else {
//         swal("Failed", res.data.error || "Something went wrong", "error");
//       }
//     } catch (err) {
//       console.error('Order error:', err);
//       swal("Error", err.response?.data?.error || "Server error", "error");
//     }
//   };

//   return (
   
//     <div className="max-w-5xl mx-auto py-8 px-4">
//       <Navbar />
//       <h1 className="text-2xl mt-20 font-bold mb-6">Checkout</h1>

//       {loading ? <p>Loading...</p> : error ? <p className="text-red-500">{error}</p> : (
//         <>
//           {/* Cart Table */}
//           <div className="bg-white rounded shadow mb-6">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-100 text-sm text-gray-600">
//                 <tr>
//                   <th className="px-4 py-2 text-left">Product</th>
//                   <th className="px-4 py-2">Price</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {cartItems.map(item => (
//                   <tr key={item.id}>
//                     <td className="px-4 py-3 flex items-center gap-3">
//                       <img src={item.image || '/placeholder.png'} className="h-12 w-12 rounded" alt="" />
//                       <span>{item.name}</span>
//                     </td>
//                     <td className="px-4 py-3">${item.product_price.toFixed(2)}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Address */}
//           <div className="bg-white p-6 rounded shadow mb-6">
//             <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>

//             {/* <label className="block mb-2 text-sm font-medium text-gray-700">Saved Address:</label>
//             <select
//               disabled={useNewAddress}
//               value={selectedAddressId}
//               onChange={(e) => setSelectedAddressId(e.target.value)}
//               className="mb-4 block w-full border rounded px-3 py-2"
//             >
//               <option value="">-- Choose Address --</option>
//               {savedAddresses.map(addr => (
//                 <option key={addr.address_id} value={addr.address_id}>
//                   {addr.village_town}, {addr.district}, {addr.state}, {addr.country} ({addr.postal_pin})
//                 </option>
//               ))}
//             </select> */}
//             <label className="block mb-2 text-sm font-medium text-gray-700">
//   Saved Address:
// </label>
// <select
//   disabled={useNewAddress}
//   value={selectedAddressId}
//   onChange={(e) => setSelectedAddressId(e.target.value)}
//   className="mb-4 block w-full border rounded px-3 py-2"
// >
//   <option value="">-- Choose Address --</option>
//   {savedAddresses.length > 0 ? (
//     savedAddresses.map((addr) => (
//       <option key={addr.address_id} value={addr.address_id}>
//         {addr.village_town}, {addr.district}, {addr.state}, {addr.country} ({addr.postal_pin})
//       </option>
//     ))
//   ) : (
//     <option disabled>No saved addresses available</option>
//   )}
// </select>


//             <div className="flex items-center gap-2 mb-4">
//               <input
//                 type="checkbox"
//                 checked={useNewAddress}
//                 onChange={() => setUseNewAddress(!useNewAddress)}
//               />
//               <label className="text-sm text-gray-600">Use New Address</label>
//             </div>

//             {useNewAddress && (
//               <>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {['street', 'villageTown', 'block', 'district', 'state', 'country', 'postalPin'].map(field => (
//                     <input
//                       key={field}
//                       name={field}
//                       placeholder={field.replace(/([A-Z])/g, ' $1')}
//                       value={newAddress[field]}
//                       onChange={(e) => setNewAddress(prev => ({ ...prev, [field]: e.target.value }))}
//                       className="border px-3 py-2 rounded w-full"
//                     />
//                   ))}
//                 </div>
//                 <button
//                   onClick={handleSubmitNewAddress}
//                   className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//                 >
//                   Submit Address
//                 </button>
//               </>
//             )}
//           </div>

//           {/* Payment */}
//           <div className="bg-white p-6 rounded shadow mb-6">
//             <h2 className="text-lg font-semibold mb-4">Payment</h2>

//             {['credit-card', 'bank-transfer', 'upi'].map(method => (
//               <div key={method} className="flex items-center mb-2">
//                 <input
//                   type="radio"
//                   name="payment"
//                   value={method}
//                   checked={paymentMethod === method}
//                   onChange={() => setPaymentMethod(method)}
//                   className="mr-2"
//                 />
//                 <label>{method.replace('-', ' ').toUpperCase()}</label>
//               </div>
//             ))}

//             {paymentMethod === 'credit-card' && (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {['name', 'number', 'expiry', 'cvv'].map(field => (
//                   <input
//                     key={field}
//                     name={field}
//                     placeholder={field.toUpperCase()}
//                     value={cardDetails[field]}
//                     onChange={(e) => setCardDetails(prev => ({ ...prev, [field]: e.target.value }))}
//                     className="border px-3 py-2 rounded"
//                   />
//                 ))}
//               </div>
//             )}

//             {paymentMethod === 'bank-transfer' && (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {['accountHolder', 'accountNumber', 'ifscCode'].map(field => (
//                   <input
//                     key={field}
//                     name={field}
//                     placeholder={field}
//                     value={bankDetails[field]}
//                     onChange={(e) => setBankDetails(prev => ({ ...prev, [field]: e.target.value }))}
//                     className="border px-3 py-2 rounded"
//                   />
//                 ))}
//               </div>
//             )}

//             {paymentMethod === 'upi' && (
//               <input
//                 type="text"
//                 placeholder="yourname@upi"
//                 value={upiId}
//                 onChange={(e) => setUpiId(e.target.value)}
//                 className="border px-3 py-2 rounded w-full"
//               />
//             )}
//           </div>

//           {/* Summary */}
//           <div className="bg-white p-6 rounded shadow">
//             <div className="flex justify-between text-lg font-semibold">
//               <span>Total</span>
//               <span>${totalPrice.toFixed(2)}</span>
//             </div>
//             <button
//               onClick={handleOrderSubmit}
//               className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded"
//             >
//               Place Order
//             </button>
//           </div>
//         </>
//       )}
      
//     </div>
//   );
// };

// export default CheckoutPage;



import React, { useState, useEffect } from 'react';
import swal from 'sweetalert';
import axios from "axios";
import Navbar from '../pages/Navbar';
import { useNavigate, useParams } from 'react-router-dom';

const CheckoutPage = () => {
  const { id } = useParams();
  const userId = id;

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [bankDetails, setBankDetails] = useState({ accountHolder: '', accountNumber: '', ifscCode: '' });
  const [upiId, setUpiId] = useState('');

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [gst, setGst] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [finalPrice, setFinalPrice] = useState(0);
  const [user, setUser] = useState({});
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    street: '',
    villageTown: '',
    block: '',
    district: '',
    state: '',
    country: '',
    postalPin: ''
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const calculateTotal = (items) => items.reduce((sum, item) => sum + (item.product_price || 0), 0);

  const fetchUserDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/buyer/profile/${userId}`);
     
        setUser(res.data);
// console.log("Fetched User:", res.data.user);    
    } catch (error) {
      console.error('User Fetch Error:', error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please login to continue');
          setLoading(false);
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };

        // Fetch cart items
        const cartRes = await axios.get('http://localhost:3000/api/cart', { headers });
        if (cartRes.data.success) {
          const items = cartRes.data.data.items.map(item => ({
            ...item,
            product_price: Number(item.product_price) || 0,
            quantity: Number(item.quantity) || 1
          }));
          setCartItems(items);
          const calculatedTotal = calculateTotal(items);
          setTotalPrice(calculatedTotal);
          setGst(calculatedTotal * 0.18);
          setFinalPrice(calculatedTotal + calculatedTotal * 0.18);
        }

        // Fetch saved addresses
        // const addressRes = await axios.get('http://localhost:3000/api/adress/get', { headers });
        // if (addressRes.data.success) {
        //   const addresses = addressRes.data.data;
        //   setSavedAddresses(addresses);
        //   const defaultAddress = addresses.find(addr => addr.is_default);
        //   if (defaultAddress) {
        //     setSelectedAddressId(defaultAddress.address_id);
        //   }
        // }

        // Fetch user profile
        fetchUserDetails();
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Failed to load cart or addresses');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const handleApplyCoupon = () => {
    if (couponCode === 'DISCOUNT10') {
      const discountAmount = totalPrice * 0.1;
      setDiscount(discountAmount);
      setFinalPrice((totalPrice + gst) - discountAmount);
      swal("Success", "Coupon applied! 10% discount added", "success");
    } else {
      swal("Invalid", "Coupon code not valid", "error");
    }
  };

  
  const handleSubmitNewAddress = async () => {
    const requiredFields = ['villageTown', 'district', 'state', 'country', 'postalPin'];
    const missing = requiredFields.filter(field => !newAddress[field]);
    if (missing.length > 0) return swal("Error", "Please fill all required address fields", "warning");

    try {
      const token = localStorage.getItem('token');
      if (!token) return swal("Unauthorized", "Login first", "error");

      const headers = { Authorization: `Bearer ${token}` };

      const payload = {
        user_id: userId,
        street: newAddress.street,
        village_town: newAddress.villageTown,
        block: newAddress.block,
        district: newAddress.district,
        state: newAddress.state,
        country: newAddress.country,
        postal_pin: newAddress.postalPin,
      };

      const res = await axios.post('http://localhost:3000/api/adress/create', payload, { headers });

      if (res.data.success) {
        swal("Success", "Address saved successfully!", "success");
        const newAddr = res.data.data;
        setSavedAddresses(prev => [...prev, newAddr]);
        setSelectedAddressId(newAddr.address_id);
        setUseNewAddress(false);
        setNewAddress({
          street: '',
          villageTown: '',
          block: '',
          district: '',
          state: '',
          country: '',
          postalPin: ''
        });
           console.log(savedAddresses);
                
      } else {
        swal("Error", res.data.message || "Failed to save address", "error");
      }
    } catch (err) {
      console.error('Address Save Error:', err);
      swal("Error", err.response?.data?.message || "Server error", "error");
    }
  };

  const handleOrderSubmit = async () => {
    if (!userId) return swal("Error", "User ID missing", "error");

    if (paymentMethod === 'credit-card') {
      const { name, number, expiry, cvv } = cardDetails;
      if (!name || !number || !expiry || !cvv)
        return swal("Incomplete", "Fill in all card details", "warning");
    } else if (paymentMethod === 'bank-transfer') {
      const { accountHolder, accountNumber, ifscCode } = bankDetails;
      if (!accountHolder || !accountNumber || !ifscCode)
        return swal("Incomplete", "Fill in all bank details", "warning");
    } else if (paymentMethod === 'upi' && !upiId) {
      return swal("Incomplete", "Enter your UPI ID", "warning");
    }

    if (!useNewAddress && !selectedAddressId) {
      return swal("Missing Address", "Select or submit an address", "warning");
    }

    const orderPayload = {
      userId,
      cartItems: cartItems.map(item => ({
        productId: item.product_id || item.id,
        price: item.product_price
      })),
      totalAmount: finalPrice,
      paymentMethod,
      shippingAddress: { addressId: selectedAddressId }
    };

    try {
      const res = await axios.post('http://localhost:3000/api/order/create', orderPayload);
      if (res.data.success) {
        swal("Success", "Order placed successfully!", "success");
        navigate(`/buyerprofile/${id}/download`);
        setCartItems([]);
      } else {
        swal("Failed", res.data.error || "Something went wrong", "error");
      }
    } catch (err) {
      console.error('Order error:', err);
      swal("Error", err.response?.data?.error || "Server error", "error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Navbar />
      <h1 className="text-2xl mt-20 font-bold mb-6">Checkout</h1>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section */}
          <div className="lg:w-2/3 space-y-6">
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-4">User Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600">Name</label>
                  <p className="text-gray-900">{user?.name || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Email</label>
                  <p className="text-gray-900">{user?.email || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Phone</label>
                  <p className="text-gray-900">{user?.phone || 'N/A'}</p>
                </div>
              </div>
            </div>

                     {/* Address Section */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
             
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Saved Address:
              </label>
              <select
                disabled={useNewAddress}
                value={selectedAddressId}
                onChange={(e) => setSelectedAddressId(e.target.value)}
                className="mb-4 block w-full border rounded px-3 py-2"
              >
                <option value="">-- Choose Address --</option>
                {savedAddresses.length > 0 ? (
                  savedAddresses.map((addr) => (
                    <option key={addr.address_id} value={addr.address_id}>
                      {addr.village_town}, {addr.district}, {addr.state}, {addr.country} ({addr.postal_pin})
                    </option>
                  ))
                ) : (
                  <option disabled>No saved addresses available</option>
                )}
              </select>

              <div className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  checked={useNewAddress}
                  onChange={() => setUseNewAddress(!useNewAddress)}
                />
                <label className="text-sm text-gray-600">Use New Address</label>
              </div>

              {useNewAddress && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['street', 'villageTown', 'block', 'district', 'state', 'country', 'postalPin'].map(field => (
                      <input
                        key={field}
                        name={field}
                        placeholder={field.replace(/([A-Z])/g, ' $1')}
                        value={newAddress[field]}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, [field]: e.target.value }))}
                        className="border px-3 py-2 rounded w-full"
                      />
                    ))}
                  </div>
                  <button
                    onClick={handleSubmitNewAddress}
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Submit Address
                  </button>
                </>
              )}
            </div>

            {/* Payment Section */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

              <div className="space-y-3 mb-4">
                {['credit-card', 'bank-transfer', 'upi'].map(method => (
                  <div key={method} className="flex items-center">
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="mr-2"
                    />
                    <label className="capitalize">{method.replace('-', ' ')}</label>
                  </div>
                ))}
              </div>

              {paymentMethod === 'credit-card' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['name', 'number', 'expiry', 'cvv'].map(field => (
                    <div key={field}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        name={field}
                        placeholder={field === 'number' ? '1234 5678 9012 3456' : ''}
                        value={cardDetails[field]}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, [field]: e.target.value }))}
                        className="border px-3 py-2 rounded w-full"
                      />
                    </div>
                  ))}
                </div>
              )}

              {paymentMethod === 'bank-transfer' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['accountHolder', 'accountNumber', 'ifscCode'].map(field => (
                    <div key={field}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        name={field}
                        value={bankDetails[field]}
                        onChange={(e) => setBankDetails(prev => ({ ...prev, [field]: e.target.value }))}
                        className="border px-3 py-2 rounded w-full"
                      />
                    </div>
                  ))}
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="border px-3 py-2 rounded w-full"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Section - Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded shadow sticky top-4">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

              {/* Products List */}
              <div className="mb-6">
               
                
                <h3 className="font-medium mb-2">Products</h3>
                <div className="space-y-3">
                  
                  {cartItems.map(item => (
                     
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                       
                        <img 
                          src= {`http://localhost:3000/uploads/${item.product_image}` } 
                          className="h-10 w-10 rounded object-cover" 
                          alt={item.name} 
                        />
                         <span className="text-sm">{item.product_name}</span>
                      </div>
                      <span className="text-sm font-medium">${item.product_price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Code */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="border px-3 py-2 rounded flex-1"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span>${gst.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                  <span>Total</span>
                  <span>${finalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Purchase Button */}
              <button
                onClick={handleOrderSubmit}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded"
              >
                Purchase Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;




// import React, { useState, useEffect } from 'react';
// import swal from 'sweetalert';
// import axios from "axios";
// import Navbar from '../pages/Navbar';
// import { useNavigate, useParams } from 'react-router-dom';

// const CheckoutPage = () => {
//   const { id } = useParams();
//   console.log("User ID from URL:", id);
  
//   const userId = id;

//   const [paymentMethod, setPaymentMethod] = useState('credit-card');
//   const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });
//   const [bankDetails, setBankDetails] = useState({ accountHolder: '', accountNumber: '', ifscCode: '' });
//   const [upiId, setUpiId] = useState('');

//   const [cartItems, setCartItems] = useState([]);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [gst, setGst] = useState(0);
//   const [discount, setDiscount] = useState(0);
//   const [couponCode, setCouponCode] = useState('');
//   const [finalPrice, setFinalPrice] = useState(0);
//  const [user,setUser] = useState([])
//   const [savedAddresses, setSavedAddresses] = useState([]);
//   const [selectedAddressId, setSelectedAddressId] = useState('');
//   const [useNewAddress, setUseNewAddress] = useState(false);
//   const [newAddress, setNewAddress] = useState({
//     street: '',
//     villageTown: '',
//     block: '',
//     district: '',
//     state: '',
//     country: '',
//     postalPin: ''
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();


//   const userDetails = async() => {
//     try {
//       const res =  await axios.get(`http://localhost:3000/api/buyer/profile/${id}`
//     } catch (error) {
      
//     }
//   }

//   const calculateTotal = (items) => items.reduce((sum, item) => sum + (item.product_price || item.price || 0), 0);

  


//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           setError('Please login to continue');
//           setLoading(false);
//           return;
//         }

//         const headers = { Authorization: `Bearer ${token}` };

//         const cartRes = await axios.get('http://localhost:3000/api/cart', { headers });
//         if (cartRes.data.success) {
//           const items = cartRes.data.data.items.map(item => ({
//             ...item,
//             product_price: Number(item.product_price) || 0,
//             quantity: Number(item.quantity) || 1
//           }));
//           setCartItems(items);
//           const calculatedTotal = calculateTotal(items);
//           setTotalPrice(calculatedTotal);
//           setGst(calculatedTotal * 0.18); // Assuming 18% GST
//           setFinalPrice(calculatedTotal + (calculatedTotal * 0.18));
//         }

//         const addressRes = await axios.get('http://localhost:3000/api/adress/get', { headers });
//         if (addressRes.data.success) {
//           const addresses = addressRes.data.data;
//           setSavedAddresses(addresses);

//           const defaultAddress = addresses.find(addr => addr.is_default);
//           if (defaultAddress) {
//             setSelectedAddressId(defaultAddress.address_id);
//           }
//         }
//       } catch (err) {
//         console.error('Fetch error:', err);
//         setError('Failed to load cart or addresses');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [userId]);

//   const handleApplyCoupon = () => {
//     // Simple coupon logic - in a real app, this would call an API
//     if (couponCode === 'DISCOUNT10') {
//       setDiscount(totalPrice * 0.1); // 10% discount
//       setFinalPrice((totalPrice + gst) * 0.9);
//       swal("Success", "Coupon applied! 10% discount added", "success");
//     } else if (couponCode) {
//       swal("Invalid", "Coupon code not valid", "error");
//     }
//   };

//   const handleSubmitNewAddress = async () => {
//     const requiredFields = ['villageTown', 'district', 'state', 'country', 'postalPin'];
//     const missing = requiredFields.filter(field => !newAddress[field]);
//     if (missing.length > 0) return swal("Error", "Please fill all required address fields", "warning");

//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return swal("Unauthorized", "Login first", "error");

//       const headers = { Authorization: `Bearer ${token}` };

//       const payload = {
//         user_id: userId,
//         street: newAddress.street,
//         village_town: newAddress.villageTown,
//         block: newAddress.block,
//         district: newAddress.district,
//         state: newAddress.state,
//         country: newAddress.country,
//         postal_pin: newAddress.postalPin,
//       };

//       const res = await axios.post('http://localhost:3000/api/adress/create', payload, { headers });

//       if (res.data.success) {
//         swal("Success", "Address saved successfully!", "success");
//         const newAddr = res.data.data;
//         setSavedAddresses(prev => [...prev, newAddr]);
//         setSelectedAddressId(newAddr.address_id);
//         setUseNewAddress(false);
//         setNewAddress({
//           street: '',
//           villageTown: '',
//           block: '',
//           district: '',
//           state: '',
//           country: '',
//           postalPin: ''
//         });
//       } else {
//         swal("Error", res.data.message || "Failed to save address", "error");
//       }
//     } catch (err) {
//       console.error('Address Save Error:', err);
//       swal("Error", err.response?.data?.message || "Server error", "error");
//     }
//   };

//   const handleOrderSubmit = async () => {
//     if (!userId) return swal("Error", "User ID missing", "error");

//     if (paymentMethod === 'credit-card') {
//       const { name, number, expiry, cvv } = cardDetails;
//       if (!name || !number || !expiry || !cvv)
//         return swal("Incomplete", "Fill in all card details", "warning");
//     } else if (paymentMethod === 'bank-transfer') {
//       const { accountHolder, accountNumber, ifscCode } = bankDetails;
//       if (!accountHolder || !accountNumber || !ifscCode)
//         return swal("Incomplete", "Fill in all bank details", "warning");
//     } else if (paymentMethod === 'upi' && !upiId) {
//       return swal("Incomplete", "Enter your UPI ID", "warning");
//     }

//     if (!useNewAddress && !selectedAddressId) {
//       return swal("Missing Address", "Select or submit an address", "warning");
//     }

//     const orderPayload = {
//       userId,
//       cartItems: cartItems.map(item => ({
//         productId: item.productId || item.product_id || item.id,
//         price: item.product_price || item.price
//       })),
//       totalAmount: finalPrice,
//       paymentMethod,
//       shippingAddress: { addressId: selectedAddressId }
//     };

//     try {
//       const res = await axios.post('http://localhost:3000/api/order/create', orderPayload);
//       if (res.data.success) {
//         swal("Success", "Order placed successfully!", "success");
//         navigate(`/buyerprofile/${id}/download`); 
//         setCartItems([]);
//       } else {
//         swal("Failed", res.data.error || "Something went wrong", "error");
//       }
//     } catch (err) {
//       console.error('Order error:', err);
//       swal("Error", err.response?.data?.error || "Server error", "error");
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto py-8 px-4">
//       <Navbar />
//       <h1 className="text-2xl mt-20 font-bold mb-6">Checkout</h1>

//       {loading ? <p>Loading...</p> : error ? <p className="text-red-500">{error}</p> : (
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Left Section - User Details, Address, Payment */}
//           <div className="lg:w-2/3 space-y-6">
//             {/* User Details Section */}
//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">User Details</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">Name</label>
//                   <p className="mt-1 text-gray-900">John Doe</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">Email</label>
//                   <p className="mt-1 text-gray-900">john@example.com</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">Phone</label>
//                   <p className="mt-1 text-gray-900">+1 234 567 890</p>
//                 </div>
//               </div>
//             </div>

        //     {/* Address Section */}
        //     <div className="bg-white p-6 rounded shadow">
        //       <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>

        //       <label className="block mb-2 text-sm font-medium text-gray-700">
        //         Saved Address:
        //       </label>
        //       <select
        //         disabled={useNewAddress}
        //         value={selectedAddressId}
        //         onChange={(e) => setSelectedAddressId(e.target.value)}
        //         className="mb-4 block w-full border rounded px-3 py-2"
        //       >
        //         <option value="">-- Choose Address --</option>
        //         {savedAddresses.length > 0 ? (
        //           savedAddresses.map((addr) => (
        //             <option key={addr.address_id} value={addr.address_id}>
        //               {addr.village_town}, {addr.district}, {addr.state}, {addr.country} ({addr.postal_pin})
        //             </option>
        //           ))
        //         ) : (
        //           <option disabled>No saved addresses available</option>
        //         )}
        //       </select>

        //       <div className="flex items-center gap-2 mb-4">
        //         <input
        //           type="checkbox"
        //           checked={useNewAddress}
        //           onChange={() => setUseNewAddress(!useNewAddress)}
        //         />
        //         <label className="text-sm text-gray-600">Use New Address</label>
        //       </div>

        //       {useNewAddress && (
        //         <>
        //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        //             {['street', 'villageTown', 'block', 'district', 'state', 'country', 'postalPin'].map(field => (
        //               <input
        //                 key={field}
        //                 name={field}
        //                 placeholder={field.replace(/([A-Z])/g, ' $1')}
        //                 value={newAddress[field]}
        //                 onChange={(e) => setNewAddress(prev => ({ ...prev, [field]: e.target.value }))}
        //                 className="border px-3 py-2 rounded w-full"
        //               />
        //             ))}
        //           </div>
        //           <button
        //             onClick={handleSubmitNewAddress}
        //             className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        //           >
        //             Submit Address
        //           </button>
        //         </>
        //       )}
        //     </div>

        //     {/* Payment Section */}
        //     <div className="bg-white p-6 rounded shadow">
        //       <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

        //       <div className="space-y-3 mb-4">
        //         {['credit-card', 'bank-transfer', 'upi'].map(method => (
        //           <div key={method} className="flex items-center">
        //             <input
        //               type="radio"
        //               name="payment"
        //               value={method}
        //               checked={paymentMethod === method}
        //               onChange={() => setPaymentMethod(method)}
        //               className="mr-2"
        //             />
        //             <label className="capitalize">{method.replace('-', ' ')}</label>
        //           </div>
        //         ))}
        //       </div>

        //       {paymentMethod === 'credit-card' && (
        //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        //           {['name', 'number', 'expiry', 'cvv'].map(field => (
        //             <div key={field}>
        //               <label className="block text-sm font-medium text-gray-700 mb-1">
        //                 {field.charAt(0).toUpperCase() + field.slice(1)}
        //               </label>
        //               <input
        //                 name={field}
        //                 placeholder={field === 'number' ? '1234 5678 9012 3456' : ''}
        //                 value={cardDetails[field]}
        //                 onChange={(e) => setCardDetails(prev => ({ ...prev, [field]: e.target.value }))}
        //                 className="border px-3 py-2 rounded w-full"
        //               />
        //             </div>
        //           ))}
        //         </div>
        //       )}

        //       {paymentMethod === 'bank-transfer' && (
        //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        //           {['accountHolder', 'accountNumber', 'ifscCode'].map(field => (
        //             <div key={field}>
        //               <label className="block text-sm font-medium text-gray-700 mb-1">
        //                 {field.replace(/([A-Z])/g, ' $1')}
        //               </label>
        //               <input
        //                 name={field}
        //                 value={bankDetails[field]}
        //                 onChange={(e) => setBankDetails(prev => ({ ...prev, [field]: e.target.value }))}
        //                 className="border px-3 py-2 rounded w-full"
        //               />
        //             </div>
        //           ))}
        //         </div>
        //       )}

        //       {paymentMethod === 'upi' && (
        //         <div>
        //           <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
        //           <input
        //             type="text"
        //             placeholder="yourname@upi"
        //             value={upiId}
        //             onChange={(e) => setUpiId(e.target.value)}
        //             className="border px-3 py-2 rounded w-full"
        //           />
        //         </div>
        //       )}
        //     </div>
        //   </div>

        //   {/* Right Section - Order Summary */}
        //   <div className="lg:w-1/3">
        //     <div className="bg-white p-6 rounded shadow sticky top-4">
        //       <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

        //       {/* Products List */}
        //       <div className="mb-6">
               
                
        //         <h3 className="font-medium mb-2">Products</h3>
        //         <div className="space-y-3">
                  
        //           {cartItems.map(item => (
                     
        //             <div key={item.id} className="flex justify-between items-center">
        //               <div className="flex items-center gap-2">
                       
        //                 <img 
        //                   src= {`http://localhost:3000/uploads/${item.product_image}` } 
        //                   className="h-10 w-10 rounded object-cover" 
        //                   alt={item.name} 
        //                 />
        //                  <span className="text-sm">{item.product_name}</span>
        //               </div>
        //               <span className="text-sm font-medium">${item.product_price.toFixed(2)}</span>
        //             </div>
        //           ))}
        //         </div>
        //       </div>

        //       {/* Coupon Code */}
        //       <div className="mb-4">
        //         <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Code</label>
        //         <div className="flex gap-2">
        //           <input
        //             type="text"
        //             placeholder="Enter coupon code"
        //             value={couponCode}
        //             onChange={(e) => setCouponCode(e.target.value)}
        //             className="border px-3 py-2 rounded flex-1"
        //           />
        //           <button
        //             onClick={handleApplyCoupon}
        //             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        //           >
        //             Apply
        //           </button>
        //         </div>
        //       </div>

        //       {/* Price Breakdown */}
        //       <div className="border-t pt-4 space-y-2">
        //         <div className="flex justify-between">
        //           <span>Subtotal</span>
        //           <span>${totalPrice.toFixed(2)}</span>
        //         </div>
        //         <div className="flex justify-between">
        //           <span>GST (18%)</span>
        //           <span>${gst.toFixed(2)}</span>
        //         </div>
        //         {discount > 0 && (
        //           <div className="flex justify-between text-green-600">
        //             <span>Discount</span>
        //             <span>-${discount.toFixed(2)}</span>
        //           </div>
        //         )}
        //         <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
        //           <span>Total</span>
        //           <span>${finalPrice.toFixed(2)}</span>
        //         </div>
        //       </div>

        //       {/* Purchase Button */}
        //       <button
        //         onClick={handleOrderSubmit}
        //         className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded"
        //       >
        //         Purchase Now
        //       </button>
        //     </div>
        //   </div>
        // </div>
//       )}
//     </div>
//   );
// };

// export default CheckoutPage;

