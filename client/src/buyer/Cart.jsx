

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import swal from 'sweetalert';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { useNavigate, useParams } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);

  const navigate = useNavigate();
  const { userId: userIdParam } = useParams();
  //const userId = localStorage.getItem('userId') || userIdParam;
  const API = 'http://localhost:3000';

  const {id} = useParams()
  console.log(id);
  const  userId = id   
     console.log(userId);
  const quotes = [
    "Digital tools amplify human potential - choose wisely",
    "The right template can save you 100 hours of development",
    "Quality digital products pay for themselves in time saved",
    "Invest in tools that grow with your business"
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  const calculateTotal = (items) =>
    items.reduce((sum, item) => sum + (item.total_price || 0), 0);

  const fetchCartItems = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Please login to view your cart');
        setLoading(false);
        return;
      }

      const response = await axios.get(`${API}/api/cart`, {
        params: { user_id: userId },
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data?.success) {
        const items = response.data.data.items.map(item => ({
          ...item,
          product_price: Number(item.product_price) || 0,
          total_price: Number(item.total_price) || 0,
          quantity: Number(item.quantity) || 1
        }));
        setCartItems(items);
        setTotalPrice(calculateTotal(items));
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch cart items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const handleRemoveItem = async (cart_id) => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.delete(`${API}/api/cart/remove`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        data: {
          cart_id,
          user_id: userId
        }
      });

      if (response.data.success) {
        const newItems = cartItems.filter(item => item.cart_id !== cart_id);
        setCartItems(newItems);
        setTotalPrice(calculateTotal(newItems));

        swal({
          title: "Removed!",
          text: "Item has been removed from your cart",
          icon: "success",
          timer: 2000
        });
      }
    } catch (err) {
      swal({
        title: "Error",
        text: err.response?.data?.error || "Failed to remove item",
        icon: "error"
      });
    }
  };

  const handleUpdateQuantity = async (cart_id, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(cart_id);
      return;
    }

    try {
      const token = localStorage.getItem('token');

      const response = await axios.put(`${API}/api/cart`, {
        cartId: cart_id,
        userId,
        quantity: newQuantity
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const updatedItems = cartItems.map(item =>
          item.cart_id === cart_id
            ? {
              ...item,
              quantity: newQuantity,
              total_price: item.product_price * newQuantity
            }
            : item
        );
        setCartItems(updatedItems);
        setTotalPrice(calculateTotal(updatedItems));
      }
    } catch (err) {
      swal({
        title: "Error",
        text: err.response?.data?.error || "Failed to update quantity",
        icon: "error"
      });
    }
  };

  const handleCheckout = async () => {
    try {
      setCheckoutLoading(true);
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `${API}/api/cart/checkout`,
        { user_id: userId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        navigate(`/checkout/${id}`);
        setCartItems([]);
        setTotalPrice(0);
      }
    } catch (err) {
      swal({
        title: "Error",
        text: err.response?.data?.error || "Failed to complete purchase",
        icon: "error"
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-medium text-gray-900">Error loading cart</h2>
          <p className="mt-2 text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen bg-gray-50">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Shopping Cart</h1>
        <p className="text-gray-600 italic">"{randomQuote}"</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <FiShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
          <p className="text-lg text-gray-600 mt-4">Your cart is empty</p>
          <p className="text-gray-500 mt-2">Add some products to get started</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.cart_id} className="bg-white rounded-lg shadow-sm p-6 flex flex-col sm:flex-row gap-6 border border-gray-200">
                <img
                  src={`${API}/uploads/${item.product_image}`}
                  alt={item.product_name}
                  className="w-full sm:w-32 h-32 object-cover rounded-lg"
                  // onError={(e) => {
                  //   console.error("Image failed:", e.target.src);
                  //   e.target.onerror = null;
                  //   // e.target.src = '/fallback.png';
                  // }}
                />

                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{item.product_name}</h3>
                      <div className="flex gap-4 mt-1">
                        <span className="text-blue-600 font-medium">${item.product_price.toFixed(2)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.cart_id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <FiTrash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="text-gray-600 mt-2 text-sm">{item.product_description}</p>

                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => handleUpdateQuantity(item.cart_id, item.quantity - 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-3 py-1">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.cart_id, item.quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-medium">${item.total_price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                <span className="font-medium">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 my-2"></div>
              <div className="flex justify-between">
                <span className="text-gray-700 font-bold">Total</span>
                <span className="text-xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={checkoutLoading || cartItems.length === 0}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition-colors"
            >
              {checkoutLoading ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import swal from 'sweetalert';
// import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
// import { useNavigate, useParams } from 'react-router-dom';

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [checkoutLoading, setCheckoutLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [totalPrice, setTotalPrice] = useState(0);

//   const navigate = useNavigate();
//   const token = localStorage.getItem('token');
//   const API = 'http://localhost:3000';
//   const { userId: userIdParam } = useParams();
//   const userId = localStorage.getItem('userId') || userIdParam;

//   const quotes = [
//     "Digital tools amplify human potential - choose wisely",
//     "The right template can save you 100 hours of development",
//     "Quality digital products pay for themselves in time saved",
//     "Invest in tools that grow with your business"
//   ];

//   const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

//   const isAuthenticated = () => {
//     return !!token;
//   };

//   const calculateTotal = (items) =>
//     items.reduce((sum, item) => sum + (item.total_price || 0), 0);

//   useEffect(() => {
//     if (!isAuthenticated()) {
//       swal({
//         title: "Authentication Required",
//         text: "Please login to view your cart",
//         icon: "warning"
//       }).then(() => {
//         navigate('/login');
//       });
//       return;
//     }

//     fetchCartItems();
//   }, [navigate]);

//   const fetchCartItems = async () => {
//     try {
//       const response = await axios.get(`${API}/api/cart`, {
//         params: { user_id: userId },
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       if (response.data?.success) {
//         const items = response.data.data.items.map(item => ({
//           ...item,
//           product_price: Number(item.product_price) || 0,
//           total_price: Number(item.total_price) || 0,
//           quantity: Number(item.quantity) || 1
//         }));
//         setCartItems(items);
//         setTotalPrice(calculateTotal(items));
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || 'Failed to fetch cart items');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRemoveItem = async (cart_id) => {
//     try {
//       const response = await axios.delete(`${API}/api/cart/remove`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         },
//         data: {
//           cart_id,
//           user_id: userId
//         }
//       });

//       if (response.data.success) {
//         const newItems = cartItems.filter(item => item.cart_id !== cart_id);
//         setCartItems(newItems);
//         setTotalPrice(calculateTotal(newItems));

//         swal({
//           title: "Removed!",
//           text: "Item has been removed from your cart",
//           icon: "success",
//           timer: 2000
//         });
//       }
//     } catch (err) {
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || "Failed to remove item",
//         icon: "error"
//       });
//     }
//   };

//   const handleUpdateQuantity = async (cart_id, newQuantity) => {
//     if (newQuantity < 1) {
//       handleRemoveItem(cart_id);
//       return;
//     }

//     try {
//       const response = await axios.put(`${API}/api/cart`, {
//         cartId: cart_id,
//         userId,
//         quantity: newQuantity
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       if (response.data.success) {
//         const updatedItems = cartItems.map(item =>
//           item.cart_id === cart_id
//             ? {
//               ...item,
//               quantity: newQuantity,
//               total_price: item.product_price * newQuantity
//             }
//             : item
//         );
//         setCartItems(updatedItems);
//         setTotalPrice(calculateTotal(updatedItems));
//       }
//     } catch (err) {
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || "Failed to update quantity",
//         icon: "error"
//       });
//     }
//   };

//   const handleCheckout = async () => {
//     try {
//       setCheckoutLoading(true);
//       const response = await axios.post(
//         `${API}/api/cart/checkout`,
//         { user_id: userId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       if (response.data.success) {
//         navigate(`/checkout/${userId}`);
//         setCartItems([]);
//         setTotalPrice(0);
//       }
//     } catch (err) {
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || "Failed to complete purchase",
//         icon: "error"
//       });
//     } finally {
//       setCheckoutLoading(false);
//     }
//   };

//   if (!isAuthenticated()) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <FiShoppingCart className="mx-auto h-12 w-12 text-blue-500 mb-4" />
//           <h3 className="text-xl font-bold text-gray-900 mb-2">Login Required</h3>
//           <p className="text-gray-600 mb-6">Please login to view your cart</p>
//           <button
//             onClick={() => navigate('/login')}
//             className="px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 transition-colors"
//           >
//             Go to Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your cart...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="text-red-500 text-4xl mb-4">⚠️</div>
//           <h2 className="text-xl font-medium text-gray-900">Error loading cart</h2>
//           <p className="mt-2 text-gray-600">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen bg-gray-50">
//       <div className="text-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Shopping Cart</h1>
//         <p className="text-gray-600 italic">"{randomQuote}"</p>
//       </div>

//       {cartItems.length === 0 ? (
//         <div className="text-center py-12">
//           <FiShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
//           <p className="text-lg text-gray-600 mt-4">Your cart is empty</p>
//           <p className="text-gray-500 mt-2">Add some products to get started</p>
//         </div>
//       ) : (
//         <div className="space-y-8">
//           <div className="space-y-4">
//             {cartItems.map((item) => (
//               <div key={item.cart_id} className="bg-white rounded-lg shadow-sm p-6 flex flex-col sm:flex-row gap-6 border border-gray-200">
//                 <img
//                   src={`${API}/uploads/${item.product_image}`}
//                   alt={item.product_name}
//                   className="w-full sm:w-32 h-32 object-cover rounded-lg"
//                 />

//                 <div className="flex-1">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h3 className="text-xl font-semibold text-gray-900">{item.product_name}</h3>
//                       <div className="flex gap-4 mt-1">
//                         <span className="text-blue-600 font-medium">${item.product_price.toFixed(2)}</span>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => handleRemoveItem(item.cart_id)}
//                       className="text-gray-400 hover:text-red-500"
//                     >
//                       <FiTrash2 className="h-5 w-5" />
//                     </button>
//                   </div>

//                   <p className="text-gray-600 mt-2 text-sm">{item.product_description}</p>

//                   <div className="flex items-center gap-4 mt-4">
//                     <div className="flex items-center border border-gray-300 rounded-lg">
//                       <button
//                         onClick={() => handleUpdateQuantity(item.cart_id, item.quantity - 1)}
//                         className="px-3 py-1 text-gray-600 hover:bg-gray-100"
//                       >
//                         -
//                       </button>
//                       <span className="px-3 py-1">{item.quantity}</span>
//                       <button
//                         onClick={() => handleUpdateQuantity(item.cart_id, item.quantity + 1)}
//                         className="px-3 py-1 text-gray-600 hover:bg-gray-100"
//                       >
//                         +
//                       </button>
//                     </div>
//                     <span className="font-medium">${item.total_price.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
//             <div className="space-y-3 mb-6">
//               <div className="flex justify-between">
//                 <span className="text-gray-700">Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
//                 <span className="font-medium">${totalPrice.toFixed(2)}</span>
//               </div>
//               <div className="border-t border-gray-200 my-2"></div>
//               <div className="flex justify-between">
//                 <span className="text-gray-700 font-bold">Total</span>
//                 <span className="text-xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
//               </div>
//             </div>
//             <button
//               onClick={handleCheckout}
//               disabled={checkoutLoading || cartItems.length === 0}
//               className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition-colors"
//             >
//               {checkoutLoading ? 'Processing...' : 'Checkout'}
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;
