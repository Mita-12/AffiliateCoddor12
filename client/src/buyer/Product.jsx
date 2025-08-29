

// import React, { useState, useEffect } from 'react';
// import { FiShoppingCart, FiHeart, FiChevronRight } from 'react-icons/fi';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import swal from 'sweetalert';

// const Product = () => {
//   const [wishlist, setWishlist] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const API_BASE_URL = 'http://localhost:3000';

//   // Fetch products and initial wishlist
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        
//         let productsData = [];
        
//         if (response.data.success && Array.isArray(response.data.products)) {
//           productsData = response.data.products;
//         } else if (Array.isArray(response.data)) {
//           productsData = response.data;
//         }

//         const formattedProducts = productsData.map(product => ({
//           id: product.id,
//           productName: product.productName || product.name,
//           productDescription: product.productDescription || product.description,
//           productPrice: parseFloat(product.productPrice || product.price),
//           productImage: product.productImage || product.image,
//           productCategory: product.productCategory || product.category
//         }));

//         setProducts(formattedProducts);
//         await loadWishlist();
//       } catch (err) {
//         console.error('Fetch error:', err);
//         setError(err.response?.data?.message || 'Failed to load products');
//       } finally {
//         setLoading(false);
//       }
//     };

//    const loadWishlist = async () => {
//   try {
//     const token = localStorage.getItem('token');
    
//     if (!token) {
//       const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
//       setWishlist(guestWishlist);
//       return;
//     }

//    const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
//   headers: { Authorization: `Bearer ${token}` }
// });

// console.log("API Response:", response.data); // Debug the actual response
//     // Handle different response formats more robustly
//     let wishlistData = [];
    
//     if (Array.isArray(response.data)) {
//       // Case 1: Response data is directly an array
//       wishlistData = response.data;
//     } else if (response.data?.data && Array.isArray(response.data.data)) {
//       // Case 2: Response has data property containing array
//       wishlistData = response.data.data;
//     } else if (response.data?.wishlist && Array.isArray(response.data.wishlist)) {
//       // Case 3: Response has wishlist property containing array
//       wishlistData = response.data.wishlist;
//     }

//     const productIds = wishlistData.map(item => item.product_id || item.id);
    
//     setWishlist(productIds);
//     localStorage.setItem('wishlist', JSON.stringify(productIds));
//   } catch (err) {
//     console.error('Failed to load wishlist:', err);
//     const fallbackWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
//     setWishlist(fallbackWishlist);
//   }
// };

//     fetchProducts();

//     // Listen for storage changes from other tabs/windows
//     const handleStorageChange = (e) => {
//       if (e.key === 'wishlist' || e.key === 'guestWishlist') {
//         const token = localStorage.getItem('token');
//         const updatedWishlist = JSON.parse(
//           token ? localStorage.getItem('wishlist') || '[]' 
//                 : localStorage.getItem('guestWishlist') || '[]'
//         );
//         setWishlist(updatedWishlist);
//       }
//     };

//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);

//  const toggleWishlist = async (productId) => {
//   try {
//     const token = localStorage.getItem('token');
//     const product = products.find(p => p.id === productId);
    
//     if (!product) {
//       throw new Error('Product not found');
//     }

//     // Determine current state before toggling
//     const isCurrentlyInWishlist = wishlist.includes(productId);
    
//     // Optimistically update UI immediately
//     setWishlist(prev => 
//       isCurrentlyInWishlist 
//         ? prev.filter(id => id !== productId)
//         : [...prev, productId]
//     );

//     // Show immediate feedback to user
//     swal({
//       title: isCurrentlyInWishlist ? "Removed!" : "Added!",
//       text: `${product.productName} has been ${isCurrentlyInWishlist ? 'removed from' : 'added to'} your wishlist`,
//       icon: "success",
//       timer: 2000
//     });

//     // Guest handling (no API call needed)
//     if (!token) {
//       const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
//       const updatedWishlist = isCurrentlyInWishlist
//         ? guestWishlist.filter(id => id !== productId)
//         : [...guestWishlist, productId];
      
//       localStorage.setItem('guestWishlist', JSON.stringify(updatedWishlist));
//       return;
//     }

//     // Authenticated API request
//     if (isCurrentlyInWishlist) {
//       await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
//         headers: { 
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         },
//         data: { product_id: productId }
//       });
//     } else {
//       await axios.post(
//         `${API_BASE_URL}/api/wishlist/add`,
//         { product_id: productId },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//     }

//     // Update from server (optional - can remove if optimistic UI is enough)
//     const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
//       headers: { Authorization: `Bearer ${token}` }
//     });

//     const updatedWishlist = response.data?.data || response.data || [];
//     const productIds = Array.isArray(updatedWishlist) 
//       ? updatedWishlist.map(item => item.product_id || item.id)
//       : [];

//     setWishlist(productIds);
//     localStorage.setItem('wishlist', JSON.stringify(productIds));

//   } catch (err) {
//     console.error('Wishlist error:', err);
    
//     // Revert UI if API call fails
//     setWishlist(prev => [...prev]);
    
//     let errorMsg = err.response?.data?.error || err.message || "Failed to update wishlist";
    
//     if (err.response?.status === 401) {
//       errorMsg = "Please login to update your wishlist";
//       localStorage.removeItem('token');
//       navigate('/login');
//     }
    
//     swal({
//       title: "Error",
//       text: errorMsg,
//       icon: "error"
//     });
//   }
// };

//   const addToCart = async (product) => {
//     try {
//       const token = localStorage.getItem('token');
//       const userId = localStorage.getItem('userId') || 'guest';
      
//       if (!token) {
//         // Guest cart handling
//         const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
//         const existingItem = guestCart.find(item => item.product_id === product.id);
        
//         if (existingItem) {
//           existingItem.quantity += 1;
//         } else {
//           guestCart.push({
//             product_id: product.id,
//             product_name: product.productName,
//             product_price: product.productPrice,
//             product_image: product.productImage,
//             quantity: 1
//           });
//         }
        
//         localStorage.setItem('guestCart', JSON.stringify(guestCart));
        
//         swal({
//           title: "Added to Cart!",
//           text: `${product.productName} has been added to your cart`,
//           icon: "success",
//           timer: 2000
//         });
//         return;
//       }

//       // Authenticated request
//       const response = await axios.post(
//         `${API_BASE_URL}/api/cart/add`,
//         {
//           product_id: product.id,
//           user_id: userId,
//           quantity: 1
//         },
//         { 
//           headers: { 
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           } 
//         }
//       );

//       if (response.data.success) {
//         swal({
//           title: "Added to Cart!",
//           text: `${product.productName} has been added to your cart`,
//           icon: "success",
//           timer: 2000
//         });
//       } else {
//         throw new Error(response.data.error || "Failed to add to cart");
//       }
//     } catch (err) {
//       console.error('Add to cart error:', err);
//       swal({
//         title: "Error",
//         text: err.response?.data?.error || err.message || "Failed to add to cart",
//         icon: "error"
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">Our Products</h1>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Premium products for your needs
//           </p>
//         </div>

//         {/* Loading State */}
//         {loading && (
//           <div className="text-center py-12">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#087096] mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading products...</p>
//           </div>
//         )}

//         {/* Error State */}
//         {error && !loading && (
//           <div className="text-center py-12">
//             <div className="text-red-500 text-4xl mb-4">⚠️</div>
//             <h2 className="text-xl font-medium text-gray-900">Error loading products</h2>
//             <p className="mt-2 text-gray-600">{error}</p>
//             <button
//               onClick={() => window.location.reload()}
//               className="mt-4 bg-[#087096] text-white py-2 px-4 rounded-lg hover:bg-[#087096]/90 transition-colors"
//             >
//               Try Again
//             </button>
//           </div>
//         )}

//         {/* Product Grid */}
//         {!loading && !error && (
//           <>
//             {products.length === 0 ? (
//               <div className="text-center py-12">
//                 <h2 className="text-xl font-medium text-gray-900">No products available</h2>
//                 <p className="mt-2 text-gray-600">Please check back later</p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {products.map((product) => (
//                   <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                     {/* Product Image */}
//                     <div className="relative h-48 overflow-hidden">
//                       <img
//                         src={
//                           product.productImage 
//                             ? `${API_BASE_URL}/uploads/${product.productImage}`
//                             : '/placeholder.jpg'
//                         }
//                         alt={product.productName}
//                         className="w-full h-full object-cover"
//                         // onError={(e) => {
//                         //   e.target.onerror = null;
//                         //   e.target.src = '/placeholder.jpg';
//                         // }}
//                       />
//                       {/* Wishlist button */}
//                    // Replace the existing wishlist button with this consistent design
// <button
//   onClick={(e) => {
//     e.stopPropagation();
//     toggleWishlist(product.id);
//   }}
//   className={`absolute top-4 right-4 p-2 rounded-full ${
//     wishlist.includes(product.id) 
//       ? 'bg-red-100 text-red-500' 
//       : 'bg-white text-gray-400'
//   } shadow-sm hover:shadow-md transition-all`}
//   aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
// >
//   <FiHeart className={`h-4 w-4 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
// </button>
//                       {/* Category badge */}
//                       {product.productCategory && (
//                         <span className="absolute bottom-4 left-4 bg-[#087096] text-white text-xs font-semibold px-3 py-1 rounded-full">
//                           {product.productCategory}
//                         </span>
//                       )}
//                     </div>

//                     {/* Product Info */}
//                     <div className="p-6">
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <h2 className="text-xl font-bold text-gray-900">{product.productName}</h2>
//                           <p className="text-gray-600 mt-1 line-clamp-2">
//                             {product.productDescription || 'No description available'}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="mt-6 flex items-center justify-between">
//                         <span className="text-2xl font-bold text-gray-900">
//                           ${product.productPrice}
//                         </span>
//                         <button
//                           onClick={() => addToCart(product)}
//                           className="flex items-center justify-center bg-[#087096] text-white py-2 px-4 rounded-lg hover:bg-[#087096]/90 transition-colors group"
//                         >
//                           <span>Add to Cart</span>
//                           <FiChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Product;



import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiHeart, FiChevronRight } from 'react-icons/fi';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import swal from 'sweetalert';

const Product = () => {
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const API_BASE_URL = 'http://localhost:3000';

  const isAuthenticated = () => {
    return !!localStorage.getItem('token');
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      swal({
        title: "Authentication Required",
        text: "Please login to access products",
        icon: "warning"
      }).then(() => {
        navigate('/login');
      });
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        
        let productsData = [];
        
        if (response.data.success && Array.isArray(response.data.products)) {
          productsData = response.data.products;
        } else if (Array.isArray(response.data)) {
          productsData = response.data;
        }

        const formattedProducts = productsData.map(product => ({
          id: product.id,
          productName: product.productName || product.name,
          productDescription: product.productDescription || product.description,
          productPrice: parseFloat(product.productPrice || product.price),
          productImage: product.productImage || product.image,
          productCategory: product.productCategory || product.category
        }));

        setProducts(formattedProducts);
        await loadWishlist();
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.response?.data?.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    const loadWishlist = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        let wishlistData = [];
        
        if (Array.isArray(response.data)) {
          wishlistData = response.data;
        } else if (response.data?.data && Array.isArray(response.data.data)) {
          wishlistData = response.data.data;
        } else if (response.data?.wishlist && Array.isArray(response.data.wishlist)) {
          wishlistData = response.data.wishlist;
        }

        const productIds = wishlistData.map(item => item.product_id || item.id);
        setWishlist(productIds);
      } catch (err) {
        console.error('Failed to load wishlist:', err);
        setWishlist([]);
      }
    };

    fetchProducts();
  }, [navigate]);

  const toggleWishlist = async (productId) => {
    if (!isAuthenticated()) {
      swal({
        title: "Login Required",
        text: "Please login to add items to your wishlist",
        icon: "warning"
      }).then(() => {
        navigate('/login');
      });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const product = products.find(p => p.id === productId);
      
      if (!product) {
        throw new Error('Product not found');
      }

      const isCurrentlyInWishlist = wishlist.includes(productId);
      
      setWishlist(prev => 
        isCurrentlyInWishlist 
          ? prev.filter(id => id !== productId)
          : [...prev, productId]
      );

      if (isCurrentlyInWishlist) {
        await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          data: { product_id: productId }
        });
      } else {
        await axios.post(
          `${API_BASE_URL}/api/wishlist/add`,
          { product_id: productId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      swal({
        title: isCurrentlyInWishlist ? "Removed!" : "Added!",
        text: `${product.productName} has been ${isCurrentlyInWishlist ? 'removed from' : 'added to'} your wishlist`,
        icon: "success",
        timer: 2000
      });
    } catch (err) {
      console.error('Wishlist error:', err);
      setWishlist(prev => [...prev]);
      
      let errorMsg = err.response?.data?.error || err.message || "Failed to update wishlist";
      
      if (err.response?.status === 401) {
        errorMsg = "Please login to update your wishlist";
        localStorage.removeItem('token');
        navigate('/login');
      }
      
      swal({
        title: "Error",
        text: errorMsg,
        icon: "error"
      });
    }
  };

  const addToCart = async (product) => {
    if (!isAuthenticated()) {
      swal({
        title: "Login Required",
        text: "Please login to add items to your cart",
        icon: "warning"
      }).then(() => {
        navigate('/login');
      });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');
      
      const response = await axios.post(
        `${API_BASE_URL}/api/cart/add`,
        {
          product_id: product.id,
          user_id: userId,
          quantity: 1
        },
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );

      if (response.data.success) {
        swal({
          title: "Added to Cart!",
          text: `${product.productName} has been added to your cart`,
          icon: "success",
          timer: 2000
        });
      } else {
        throw new Error(response.data.error || "Failed to add to cart");
      }
    } catch (err) {
      console.error('Add to cart error:', err);
      swal({
        title: "Error",
        text: err.response?.data?.error || err.message || "Failed to add to cart",
        icon: "error"
      });
    }
  };

  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h2 className="text-xl font-medium text-gray-900">Authentication Required</h2>
          <p className="mt-2 text-gray-600">Please login to view products</p>
          <button
            onClick={() => navigate('/login')}
            className="mt-4 bg-[#087096] text-white py-2 px-4 rounded-lg hover:bg-[#087096]/90 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Our Products</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Premium products for your needs
          </p>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#087096] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-12">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h2 className="text-xl font-medium text-gray-900">Error loading products</h2>
            <p className="mt-2 text-gray-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-[#087096] text-white py-2 px-4 rounded-lg hover:bg-[#087096]/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {products.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="text-xl font-medium text-gray-900">No products available</h2>
                <p className="mt-2 text-gray-600">Please check back later</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={
                          product.productImage 
                            ? `${API_BASE_URL}/uploads/${product.productImage}`
                            : '/placeholder.jpg'
                        }
                        alt={product.productName}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        className={`absolute top-4 right-4 p-2 rounded-full ${
                          wishlist.includes(product.id) 
                            ? 'bg-red-100 text-red-500' 
                            : 'bg-white text-gray-400'
                        } shadow-sm hover:shadow-md transition-all`}
                        aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                      >
                        <FiHeart className={`h-4 w-4 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                      </button>
                      {product.productCategory && (
                        <span className="absolute bottom-4 left-4 bg-[#087096] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {product.productCategory}
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-xl font-bold text-gray-900">{product.productName}</h2>
                          <p className="text-gray-600 mt-1 line-clamp-2">
                            {product.productDescription || 'No description available'}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-2xl font-bold text-gray-900">
                          ${product.productPrice}
                        </span>
                        <button
                          onClick={() => addToCart(product)}
                          className="flex items-center  justify-center bg-[#087096] text-white py-2 px-4 rounded-lg hover:bg-[#087096]/90 transition-colors group"
                        >
                          <span>Add to Cart</span>
                          <FiChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Product;