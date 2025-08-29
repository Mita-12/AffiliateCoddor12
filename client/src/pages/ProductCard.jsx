// import React from "react";
// import { ShoppingCart, Star } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// // const themes = [
// //   {
// //     title: "AgenRiver – Creative Digital Agency WordPress Theme",
// //     author: "by themexriver in Creative",
// //     price: "$29",
// //     sales: "72 Sales",
// //     image:
// //       "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?auto=compress&cs=tinysrgb&w=600",
// //     rating: 3,
// //     badge: "Popular",
// //   },
// //   {
// //     title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
// //     author: "by NAAPO in Portfolio",
// //     price: "$59",
// //     sales: "50 Sales",
// //     image:
// //       "https://images.pexels.com/photos/4386421/pexels-photo-4386421.jpeg?auto=compress&cs=tinysrgb&w=600",
// //     rating: 5,
// //     badge: "New",
// //   },
// //   {
// //     title: "Hubsteel – Industry & Manufacturing Factory Theme",
// //     author: "by Case-Themes in Business",
// //     price: "$47",
// //     sales: "23 Sales",
// //     image:
// //       "https://images.pexels.com/photos/7667442/pexels-photo-7667442.jpeg?auto=compress&cs=tinysrgb&w=600",
// //     rating: 4,
// //   },
// //   {
// //     title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
// //     author: "by NAAPO in Portfolio",
// //     price: "$59",
// //     sales: "50 Sales",
// //     image:
// //       "https://images.pexels.com/photos/7567222/pexels-photo-7567222.jpeg?auto=compress&cs=tinysrgb&w=600",
// //     rating: 5,
// //     badge: "Trending",
// //   },
// // ];

// // const StarRating = ({ rating = 0 }) => (
// //   <div className="flex items-center gap-0.5 mb-1">
// //     {[1, 2, 3, 4, 5].map((n) => (
// //       <Star
// //         key={n}
// //         size={16}
// //         className={n <= rating ? "text-yellow-400 fill-yellow-300" : "text-gray-300"}
// //         fill={n <= rating ? "#facc15" : "none"}
// //       />
// //     ))}
// //   </div>
// // );

// const FeaturedThemes = () => {
//   const navigate = useNavigate()
//   return (
//     <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans">
//       {/* Left Featured Card */}
//       <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-200 p-8 text-center shadow-md flex flex-col justify-between">
//         <h3 className="text-2xl font-extrabold text-gray-800 mb-3 tracking-tight">
//           Featured Themes
//         </h3>
//         <p className="italic text-md text-gray-600 mb-8 mt-4">
//           Every week, our staff hand-picks some of the best new website themes from our collection.
//         </p>
//         <button   onClick={()=> navigate('/allthememodel')} className="bg-[#087096] hover:from-green-600 hover:to-[#087096] text-white font-semibold text-base px-6 py-2 rounded-lg shadow transition-all duration-200 hover:scale-105">
//           View all featured themes
//         </button>
//       </div>
//       {/* Themes Grid */}
//       <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
//         {themes.map((theme, i) => (
//           <div
//             key={i}
//             className="relative bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-200 p-4 flex flex-col group hover:-translate-y-1"
//           >
//             {/* Badge */}
//             {theme.badge && (
//               <span className="absolute top-3 left-3 bg-gradient-to-tr from-green-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow">
//                 {theme.badge}
//               </span>
//             )}
//             {/* Image */}
//             <img
//               src={theme.image}
//               alt={theme.title}
//               className="rounded-xl w-full h-44 object-cover mb-4 border border-gray-200 group-hover:scale-105 transition-transform duration-200"
//             />

//             {/* Content */}
//             <h4 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
//               {theme.title}
//             </h4>
//             <p className="text-xs text-gray-500 mb-2">{theme.author}</p>

//             {/* Rating */}
//             <StarRating rating={theme.rating} />

//             {/* Price + Sales */}
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-lg font-bold text-[#087096]">{theme.price}</span>
//               <span className="text-xs text-gray-500">{theme.sales}</span>
//             </div>

//             {/* Actions */}
//             <div className="flex justify-between items-center gap-2 mt-auto">
//               <button onClick={()=>navigate('/cart')} className="flex-1 flex items-center justify-center border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-700 px-2 py-2 text-sm transition-all duration-150">
//                 <ShoppingCart size={18} className="mr-1 font-bold" />
//                 <span className="font-bold">Add</span>
//               </button>
//               <button onClick={()=> navigate('/livepreview2')} className="flex-1 bg-[#087096]  text-white border border-blue-500 hover:from-green-600 hover:to-[#087096] hover:text-white cursor-pointer rounded-lg px-2 py-2 text-sm font-semibold shadow transition-all duration-150">
//                 Live Preview
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FeaturedThemes;


import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Star, Heart } from "lucide-react";
import { toast } from 'react-toastify';
import swal from 'sweetalert';

const FeaturedThemes = () => {
  const [themes, setThemes] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const API_BASE_URL = 'http://localhost:3000';

  // Check authentication status
  const isAuthenticated = () => {
    return !!localStorage.getItem('token');
  };

  // Fetch themes and wishlist
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        if (res.data.success) {
          setThemes(res.data.products);
        }

        // Load wishlist if authenticated
        if (isAuthenticated()) {
          await fetchWishlist();
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fetch user's wishlist
  const fetchWishlist = async () => {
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
    }
  };

  // Toggle wishlist item
  const toggleWishlist = async (productId) => {
    if (!isAuthenticated()) {
      toast.warning("Please login to add items to your wishlist");
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const isInWishlist = wishlist.includes(productId);

      // Optimistic UI update
      setWishlist(prev => 
        isInWishlist 
          ? prev.filter(id => id !== productId)
          : [...prev, productId]
      );

      if (isInWishlist) {
        await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          data: { product_id: productId }
        });
        toast.success("Removed from wishlist");
      } else {
        await axios.post(
          `${API_BASE_URL}/api/wishlist/add`,
          { product_id: productId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Added to wishlist");
      }
    } catch (err) {
      console.error('Wishlist error:', err);
      // Revert on error
      setWishlist(prev => [...prev]);
      toast.error(err.response?.data?.error || "Failed to update wishlist");
    }
  };

  // Add to cart function
  const addToCart = async (product) => {
    if (!isAuthenticated()) {
      toast.warning("Please login to add items to your cart");
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');
      
      await axios.post(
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
      toast.success(`${product.productName} added to cart`);
    } catch (err) {
      console.error('Add to cart error:', err);
      toast.error(err.response?.data?.error || "Failed to add to cart");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans">
      {/* Left Featured Card */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-200 p-8 text-center shadow-md flex flex-col justify-between">
        <h3 className="text-2xl font-extrabold text-gray-800 mb-3 tracking-tight">
          Featured Themes
        </h3>
        <p className="italic text-md text-gray-600 mb-8 mt-4">
          Every week, our staff hand-picks some of the best new website themes from our collection.
        </p>
        <button 
          onClick={() => navigate('/allthememodel')} 
          className="bg-[#087096] hover:from-green-600 hover:to-[#087096] text-white font-semibold text-base px-6 py-2 rounded-lg shadow transition-all duration-200 hover:scale-105"
        >
          View all featured themes
        </button>
      </div>

      {/* Themes Grid */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {themes.slice(0, 4).map((theme, i) => (
          <div
            key={i}
            className="relative bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-200 p-4 flex flex-col group hover:-translate-y-1"
          >
            {theme.badge && (
              <span className="absolute top-3 left-3 bg-gradient-to-tr from-green-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow">
                {theme.badge}
              </span>
            )}

            {/* Wishlist button */}
            <button
              onClick={() => toggleWishlist(theme.id)}
              className={`absolute top-3 right-3 p-2 rounded-full ${
                wishlist.includes(theme.id) 
                  ? 'text-red-500 bg-red-50' 
                  : 'text-gray-400 bg-white'
              } shadow-sm hover:shadow-md transition-all z-10`}
              aria-label={wishlist.includes(theme.id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart 
                className={`h-5 w-5 ${wishlist.includes(theme.id) ? 'fill-current' : ''}`} 
              />
            </button>

            <img
              src={`${API_BASE_URL}/uploads/${theme.productImage}`}
              alt={theme.productName}
              className="rounded-xl w-full h-44 object-cover mb-4 border border-gray-200 group-hover:scale-105 transition-transform duration-200"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/placeholder-product.jpg';
              }}
            />

            <h4 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
              {theme.productName}
            </h4>
            <p className="text-xs text-gray-500 mb-2">{theme.productCategory}</p>

            <div className="flex items-center gap-1 mb-2">
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <span className="text-sm text-gray-600">{theme.rating || '4.5'}</span>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-[#087096]">${theme.productPrice}</span>
              <span className="text-xs text-gray-500">
                Updated: {new Date(theme.updated_at).toLocaleDateString()}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2 mt-auto">
              <button
                onClick={() => addToCart(theme)}
                className="flex-1 flex items-center justify-center border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-700 px-2 py-2 text-sm transition-all duration-150"
              >
                <ShoppingCart size={18} className="mr-1 font-bold" />
                <span className="font-bold">Add</span>
              </button>
              <button
                onClick={() => navigate(`/livepreview2/${theme.id}`)}
                className="flex-1 bg-[#087096] text-white border border-blue-500 hover:from-green-600 hover:to-[#087096] hover:text-white cursor-pointer rounded-lg px-2 py-2 text-sm font-semibold shadow transition-all duration-150"
              >
                Live Preview
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedThemes;

