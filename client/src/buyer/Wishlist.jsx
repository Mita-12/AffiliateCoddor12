


// import React, { useState, useEffect } from 'react';
// import { FiHeart, FiShoppingCart, FiTrash2, FiArrowLeft } from 'react-icons/fi';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import swal from 'sweetalert';

// const Wishlist = () => {
//   const [wishlistItems, setWishlistItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const token = localStorage.getItem('token');
//   const user = localStorage.getItem('user');
//   const API_BASE_URL = 'http://localhost:3000';

//   const fetchWishlist = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       if (!token || !user) {
//         throw new Error('Please login to view your wishlist');
//       }

//       const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
//         headers: { 
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
      
//       if (response.data.success) {
//         setWishlistItems(response.data.data);
//         // Update localStorage to sync with Product component
//         const productIds = response.data.data.map(item => item.product_id);
//         localStorage.setItem('wishlist', JSON.stringify(productIds));
//       } else {
//         throw new Error(response.data.error || 'Invalid response format');
//       }
//     } catch (err) {
//       console.error("Full error details:", {
//         message: err.message,
//         status: err.response?.status,
//         data: err.response?.data
//       });

//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         localStorage.removeItem('userId');
//         swal({
//           title: "Session Expired",
//           text: "Please login again",
//           icon: "warning"
//         }).then(() => {
//           navigate('/login');
//         });
//       } else {
//         setError(err.response?.data?.error || err.message || "Failed to load wishlist");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchWishlist();

//     // Listen for storage changes from Product component
//     const handleStorageChange = (e) => {
//       if (e.key === 'wishlist') {
//         fetchWishlist();
//       }
//     };

//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);

//   const handleRemove = async (wishlistId, productId, productName) => {
//     try {
//       await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
//         headers: {
//           Authorization: `Bearer ${token}`
//         },
//         data: { 
//           wishlist_id: wishlistId,
//           product_id: productId
//         }
//       });
    
//       // Update local state
//       setWishlistItems(prev => prev.filter(item => item.wishlist_id !== wishlistId));
      
//       // Also update the localStorage wishlist to sync with Product component
//       const currentWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
//       const updatedWishlist = currentWishlist.filter(id => id !== productId);
//       localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    
//       swal({
//         title: "Removed!",
//         text: `${productName} has been removed from your wishlist`,
//         icon: "success",
//         timer: 2000
//       });
//     } catch (err) {
//       console.error('Remove error:', err);
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || "Failed to remove item",
//         icon: "error"
//       });

//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         navigate('/login');
//       }
//     }
//   };

//   const handleAddToCart = async (product) => {
//     try {
//       const response = await axios.post(
//         `${API_BASE_URL}/api/cart/add`,
//         {
//           product_id: product.product_id,
//           quantity: 1
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       if (response.data.success) {
//         swal({
//           title: "Added to Cart!",
//           text: `${product.product_name} has been added to your cart`,
//           icon: "success",
//           timer: 2000
//         });
//       }
//     } catch (err) {
//       console.error('Add to cart error:', err);
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || "Failed to add to cart",
//         icon: "error"
//       });

//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         navigate('/login');
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#087096] mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading your wishlist...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md">
//           <FiHeart className="mx-auto h-12 w-12 text-red-500 mb-4" />
//           <h3 className="text-xl font-bold text-gray-900 mb-2">Error Loading Wishlist</h3>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 mr-2 transition-colors"
//           >
//             Try Again
//           </button>
//           <button
//             onClick={() => navigate('/products')}
//             className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
//           >
//             Browse Products
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center text-[#087096] hover:text-[#087096]/90 mb-6 transition-colors"
//         >
//           <FiArrowLeft className="mr-2" />
//           Back to Products
//         </button>

//         <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Wishlist</h1>

//         {wishlistItems.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-xl shadow-sm">
//             <FiHeart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
//             <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
//             <p className="mt-1 text-gray-500 mb-6">Start adding products you love!</p>
//             <button
//               onClick={() => navigate('/products')}
//               className="inline-flex items-center px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 transition-colors"
//             >
//               Browse Products
//             </button>
//           </div>
//         ) : (
//           <div className="grid gap-6">
//             {wishlistItems.map((item) => (
//               <div
//                 key={item.wishlist_id}
//                 className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
//               >
//                 <div className="p-6 flex flex-col sm:flex-row gap-6">
//                   <div className="flex-shrink-0">
//                     <img
//                       className="w-32 h-32 object-cover rounded-lg border border-gray-200"
//                       src={
//                         item.product_image 
//                           ? `${API_BASE_URL}/uploads/${item.product_image}`
//                           : '/placeholder-product.jpg'
//                       }
//                       alt={item.product_name}
//                       onError={(e) => {
//                         e.target.onerror = null;
//                         e.target.src = '/placeholder-product.jpg';
//                       }}
//                     />
//                   </div>
//                   <div className="flex-grow">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <h3 className="text-xl font-bold text-gray-900">{item.product_name}</h3>
//                         <p className="text-gray-600 mt-1 line-clamp-2">
//                           {item.product_description || 'No description available'}
//                         </p>
//                         <p className="text-2xl font-bold text-[#087096] mt-2">
//                           ${item.product_price}
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => handleRemove(item.wishlist_id, item.product_id, item.product_name)}
//                         className="text-gray-400 hover:text-red-500 transition-colors p-2"
//                         aria-label="Remove from wishlist"
//                       >
//                         <FiTrash2 className="h-5 w-5" />
//                       </button>
//                     </div>
//                     <div className="mt-4 flex flex-wrap gap-3">
//                       <button
//                         onClick={() => handleAddToCart(item)}
//                         className="flex items-center bg-[#087096] text-white py-2 px-4 rounded-md hover:bg-[#087096]/90 transition-colors"
//                       >
//                         <FiShoppingCart className="mr-2" />
//                         Add to Cart
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Wishlist;



import React, { useState, useEffect } from 'react';
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import swal from 'sweetalert';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const API_BASE_URL = 'http://localhost:3000';

  const isAuthenticated = () => {
    return !!token;
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      swal({
        title: "Authentication Required",
        text: "Please login to view your wishlist",
        icon: "warning"
      }).then(() => {
        navigate('/login');
      });
      return;
    }

    fetchWishlist();
  }, [navigate]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data.success) {
        setWishlistItems(response.data.data);
      } else {
        throw new Error(response.data.error || 'Invalid response format');
      }
    } catch (err) {
      console.error("Full error details:", err);
      
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        swal({
          title: "Session Expired",
          text: "Please login again",
          icon: "warning"
        }).then(() => {
          navigate('/login');
        });
      } else {
        setError(err.response?.data?.error || err.message || "Failed to load wishlist");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (wishlistId, productId, productName) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        data: { 
          wishlist_id: wishlistId,
          product_id: productId
        }
      });
    
      setWishlistItems(prev => prev.filter(item => item.wishlist_id !== wishlistId));
      
      swal({
        title: "Removed!",
        text: `${productName} has been removed from your wishlist`,
        icon: "success",
        timer: 2000
      });
    } catch (err) {
      console.error('Remove error:', err);
      swal({
        title: "Error",
        text: err.response?.data?.error || "Failed to remove item",
        icon: "error"
      });

      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/cart/add`,
        {
          product_id: product.product_id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        swal({
          title: "Added to Cart!",
          text: `${product.product_name} has been added to your cart`,
          icon: "success",
          timer: 2000
        });
      }
    } catch (err) {
      console.error('Add to cart error:', err);
      swal({
        title: "Error",
        text: err.response?.data?.error || "Failed to add to cart",
        icon: "error"
      });

      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FiHeart className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Login Required</h3>
          <p className="text-gray-600 mb-6">Please login to view your wishlist</p>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#087096] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md">
          <FiHeart className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Error Loading Wishlist</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 mr-2 transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={() => navigate('/products')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-[#087096] hover:text-[#087096]/90 mb-6 transition-colors"
        >
          <FiArrowLeft className="mr-2" />
          Back to Products
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <FiHeart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
            <p className="mt-1 text-gray-500 mb-6">Start adding products you love!</p>
            <button
              onClick={() => navigate('/products')}
              className="inline-flex items-center px-4 py-2 bg-[#087096] text-white rounded-md hover:bg-[#087096]/90 transition-colors"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.wishlist_id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6 flex flex-col sm:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <img
                      className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                      src={
                        item.product_image 
                          ? `${API_BASE_URL}/uploads/${item.product_image}`
                          : '/placeholder-product.jpg'
                      }
                      alt={item.product_name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/placeholder-product.jpg';
                      }}
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{item.product_name}</h3>
                        <p className="text-gray-600 mt-1 line-clamp-2">
                          {item.product_description || 'No description available'}
                        </p>
                        <p className="text-2xl font-bold text-[#087096] mt-2">
                          ${item.product_price}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemove(item.wishlist_id, item.product_id, item.product_name)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        aria-label="Remove from wishlist"
                      >
                        <FiTrash2 className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="flex items-center bg-[#087096] text-white py-2 px-4 rounded-md hover:bg-[#087096]/90 transition-colors"
                      >
                        <FiShoppingCart className="mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;