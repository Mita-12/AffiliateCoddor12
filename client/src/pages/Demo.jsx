


// import React from "react";
// import { Button } from "../components/ui/button";
// import { useNavigate } from "react-router-dom";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// const products = [
//   {
//     title: "E-commerce Template",
//     description: "A sleek online store layout",
//     content: "Built with React & Tailwind. Perfect for online shops.",
//     footer: "Starts at $29",
//     image:
//       "https://market-resized.envatousercontent.com/previews/files/308056511/preview-woocommerce-shop-builder.png?w=590&h=300&cf_fit=crop&crop=top&format=auto&q=85&s=bec650380240f34266ec96a6d6c857ad378ad335fab7f4eda0a37d0ae5f03061",
//   },
//   {
//     title: "Admin Dashboard",
//     description: "Modern admin panel UI",
//     content: "Features user stats, charts, and dark mode.",
//     footer: "Starts at $39",
//     image:
//       "https://assets.market-storefront.envato-static.com/storefront/assets/home/codecanyon/category-tiles-mobile-99112adf0558a6db4bf16d82441a000921b5bb0a5ac1436fa473e0bc882be9ec.avif",
//   },
//   {
//     title: "E-commerce Template",
//     description: "A sleek online store layout",
//     content: "Built with React & Tailwind. Perfect for online shops.",
//     footer: "Starts at $29",
//     image:
//       "https://market-resized.envatousercontent.com/previews/files/308056511/preview-woocommerce-shop-builder.png?w=590&h=300&cf_fit=crop&crop=top&format=auto&q=85&s=bec650380240f34266ec96a6d6c857ad378ad335fab7f4eda0a37d0ae5f03061",
//   },
//   {
//     title: "Admin Dashboard",
//     description: "Modern admin panel UI",
//     content: "Features user stats, charts, and dark mode.",
//     footer: "Starts at $39",
//     image:
//       "https://assets.market-storefront.envato-static.com/storefront/assets/home/codecanyon/category-tiles-mobile-99112adf0558a6db4bf16d82441a000921b5bb0a5ac1436fa473e0bc882be9ec.avif",
//   },
// ];

// const Demo = () => {
//   const navigate = useNavigate();

//   // const buyProduct = () => {
//   //   navigate("/buy");
//   // };

//   return (
//     <div className="flex flex-col lg:flex-row gap-3 p-6 md:p-10 bg-cyan-50 rounded-2xl overflow-hidden">
//       {/* Left Section */}
//       <div className="lg:w-[40%] w-full flex flex-col justify-center space-y-6 animate-fade-up opacity-0">
//         <h1 className="ml-5 text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
//           <span className="text-purple-700">Best Selling</span> Templates This Week
//         </h1>
//         <p className="text-gray-600 ml-5">
//           Discover this week's most popular web themes & templates.
//         </p>
//         <Button
//           onClick={() => navigate("/templates")}
//           className="ml-5 w-fit text-white bg-[#087096] hover:bg-purple-700 transition-all hover:scale-105"
//         >
//           View All
//         </Button>
//       </div>

//       {/* Product Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full animate-fade-up opacity-0 delay-200">
//         {products.map((product, index) => (
//           <Card
//             key={index}
//             onClick={() => navigate("/livepreview")}
//             className=" cursor-pointer overflow-hidden border-none shadow-md rounded-lg transition-all duration-300 hover:scale-102 hover:shadow-purple-300 group "
//           >
//             <div className="overflow-hidden">
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="w-full h-24 object-cover transition-transform duration-300 group-hover:scale-105"
//               />
//             </div>

//             <CardHeader className="px-4  ">
//               <CardTitle className="text-base text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
//                 {product.title}
//               </CardTitle>
//               <CardDescription className="text-xs text-gray-600">
//                 {product.description}
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="px-4 py-1">
//               <p className="text-xs text-gray-700">{product.content}</p>
//             </CardContent>

//             <CardFooter className="px-4 py-2">
//               <button
//                 // onClick={()=> navigate('/buy')}
//                 className="w-full cursor-pointer bg-[#087096] text-white py-1.5 rounded-md text-xs font-medium transition hover:bg-purple-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
//               >
//                 Live Preview
//               </button>
//             </CardFooter>
//           </Card>
//         ))}
//       </div>

//       {/* Animation styles */}
//       <style>{`
//         @keyframes fade-up {
//           0% {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fade-up {
//           animation: fade-up 0.8s ease-out forwards;
//         }
//         .delay-200 {
//           animation-delay: 0.6s;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Demo;


import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from 'react-toastify';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const Demo = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  // Fetch products and wishlist on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch products
        const productsRes = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        if (productsRes.data.success) {
          setProducts(productsRes.data.products.slice(0, 4)); // Get first 4 products
        }

        // Fetch wishlist if authenticated
        if (isAuthenticated()) {
          await fetchWishlist();
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    return !!token;
  };

  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Handle different response formats
      let wishlistData = [];
      if (Array.isArray(response.data)) {
        wishlistData = response.data;
      } else if (response.data?.data) {
        wishlistData = Array.isArray(response.data.data) ? response.data.data : [];
      } else if (response.data?.wishlist) {
        wishlistData = Array.isArray(response.data.wishlist) ? response.data.wishlist : [];
      }

      const productIds = wishlistData.map(item => item.product_id || item.productId || item.id);
      setWishlist(productIds);
    } catch (err) {
      console.error('Failed to load wishlist:', err);
      if (err.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#087096]"></div>
      </div>
    );
  }
return (
    <div className="flex flex-col lg:flex-row gap-3 p-6 md:p-10 bg-cyan-50 rounded-2xl overflow-hidden">
      {/* Left Section */}
      <div className="lg:w-[40%] w-full flex flex-col justify-center space-y-6 animate-fade-up opacity-0">
        <h1 className="ml-5 text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
          <span className="text-purple-700 font-extrabold">Best Selling</span> Templates This Week
        </h1>
        <p className="text-gray-600 ml-5 text-sm md:text-base font-medium">
          Discover this week's most popular web themes & templates.
        </p>
        <Button
          onClick={() => navigate("/allthememodel")}
          className="ml-5 w-fit text-white bg-[#087096] hover:bg-purple-700 transition-all hover:scale-105 text-sm md:text-base font-medium"
        >
          View All
        </Button>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full animate-fade-up opacity-0 delay-200">
        {products.map((product, index) => (
          <Card
            key={product.id || index}
            className="cursor-pointer overflow-hidden border-none shadow-md rounded-lg transition-all duration-300 hover:scale-102 hover:shadow-purple-300 group"
          >
            <div className="relative">
              <img
                src={`${API_BASE_URL}/uploads/${product.productImage}`}
                alt={product.productName}
                className="w-full h-32 md:h-40 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '';
                }}
              />
            </div>

            {/* Combined product name and action buttons */}
            <CardHeader className="px-4 pt-3 pb-1">
              <div className="flex justify-between items-center">
                <CardTitle className="text-base md:text-lg font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                  {product.productName}
                </CardTitle>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`p-1.5 rounded-full ${
                      wishlist.includes(product.id)
                        ? 'bg-red-50 text-red-500'
                        : 'bg-gray-50 text-gray-500'
                    } shadow-sm hover:shadow-md transition-all`}
                    aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart 
                      size={16} 
                      className={wishlist.includes(product.id) ? 'fill-current' : ''} 
                    />
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="p-1.5 bg-gray-50 text-gray-500 rounded-full shadow-sm hover:shadow-md transition-all hover:text-[#087096]"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
              <CardDescription className="text-xs md:text-sm text-gray-600 font-medium mt-1">
                {product.productCategory}
              </CardDescription>
            </CardHeader>

            <CardContent className="px-4 py-1">
              <p className="text-xs md:text-sm text-gray-700 line-clamp-2 font-medium">
                {product.productDescription}
              </p>
              <p className="text-sm md:text-base font-bold text-[#087096] mt-1">
                ${product.productPrice}
              </p>
            </CardContent>

            <CardFooter className="px-4 py-2">
              <button
                onClick={() => navigate(`/livepreview2/${product.id}`)}
                className="w-full cursor-pointer bg-[#087096] text-white py-2 rounded-md text-sm font-semibold transition hover:bg-purple-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
              >
                Live Preview
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes fade-up {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
};

export default Demo;