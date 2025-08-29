// import React, { useState, useEffect } from "react";
// import Navbar from "./Navbar";
// import Footer from "./Footer";
// import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, X, Heart } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import "animate.css";
// import axios from "axios";
// import swal from "sweetalert";

// const API_BASE_URL = "http://localhost:3000";

// const categories = [
//   { name: "Ecommerce", count: 2 },
//   { name: "Admin", count: 2 },
//   { name: "Blog", count: 2 },
//   { name: "Portfolio", count: 1 },
//   { name: "SaaS", count: 1 },
//   { name: "UI Kit", count: 1 },
//   { name: "Authentication", count: 1 },
//   { name: "Real Estate", count: 1 },
//   { name: "Education", count: 1 },
//   { name: "Restaurant", count: 1 },
//   { name: "Social", count: 1 },
//   { name: "Html5", count: 4 },
//   { name: "CSS", count: 1 },
//   { name: "WordPress", count: 2 },
//   { name: "Mobile", count: 5 },
//   { name: "PHP Scripts", count: 4 },
//   { name: ".NET", count: 1 },
//   { name: "Plugins", count: 2 },
//   { name: "Apps", count: 5 },
//   { name: "Edge Animated Templates", count: 4 },
// ];

// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" }
// ];

// const ratingOptions = [5, 4, 3, 2, 1];

// function filterTemplates(templates, filters, search) {
//   return templates.filter((tpl) => {
//     if (filters.category.length && !filters.category.includes(tpl.productCategory))
//       return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && parseFloat(tpl.productPrice) === 0)
//         return true;
//       if (filters.price.includes("paid") && parseFloat(tpl.productPrice) > 0)
//         return true;
//       return false;
//     }
//     if (
//       filters.rating.length &&
//       !filters.rating.includes(Math.floor(tpl.productRating || 0)))
//       return false;
//     if (
//       search &&
//       !tpl.productName.toLowerCase().includes(search.toLowerCase())
//     )
//       return false;
//     return true;
//   });
// }

// function FilterSidebar({ filters, setFilters, open, setOpen, mobile }) {
//   const handleCheckbox = (type, value) => {
//     setFilters((prev) => {
//       const arr = prev[type];
//       return {
//         ...prev,
//         [type]: arr.includes(value)
//           ? arr.filter((v) => v !== value)
//           : [...arr, value],
//       };
//     });
//   };

//   return (
//     <aside
//       className={`${
//         mobile
//           ? `fixed inset-0 z-50 bg-white p-6 overflow-y-auto transform ${
//               open ? "translate-x-0" : "-translate-x-full"
//             } transition-transform duration-300 ease-in-out`
//           : "hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft"
//       }`}
//     >
//       {mobile && (
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-xl font-bold text-gray-800">Filter</h3>
//           <button onClick={() => setOpen(false)} className="p-1">
//             <X size={24} />
//           </button>
//         </div>
//       )}
//       <div className="mb-6">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
//         <div className="space-y-2">
//           {categories.map((cat) => (
//             <label
//               key={cat.name}
//               className="flex items-center gap-2 cursor-pointer justify-between"
//             >
//               <div>
//                 <input
//                   type="checkbox"
//                   checked={filters.category.includes(cat.name)}
//                   onChange={() => handleCheckbox("category", cat.name)}
//                   className="accent-[#086097]"
//                 />
//                 <span className="text-gray-700 ml-2">{cat.name}</span>
//               </div>
//               <span className="text-xs text-gray-500">{cat.count}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//       <div className="mb-6 border-t pt-4 border-gray-200">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Price</h4>
//         <div className="space-y-2">
//           {priceOptions.map((p) => (
//             <label
//               key={p.value}
//               className="flex items-center gap-2 cursor-pointer"
//             >
//               <input
//                 type="checkbox"
//                 checked={filters.price.includes(p.value)}
//                 onChange={() => handleCheckbox("price", p.value)}
//                 className="accent-[#086097]"
//               />
//               <span className="text-gray-700">{p.label}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//       <div className="border-t pt-4 border-gray-200">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Rating</h4>
//         <div className="space-y-2">
//           {ratingOptions.map((r) => (
//             <label key={r} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.rating.includes(r)}
//                 onChange={() => handleCheckbox("rating", r)}
//                 className="accent-[#086097]"
//               />
//               <span className="text-gray-700 flex items-center">
//                 {Array.from({ length: r }).map((_, i) => (
//                   <Star
//                     key={i}
//                     className="w-4 h-4 text-yellow-400 inline"
//                     fill="currentColor"
//                   />
//                 ))}
//                 &nbsp;{r} & up
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>
//       {mobile && (
//         <button
//           onClick={() => setOpen(false)}
//           className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium"
//         >
//           Apply Filters
//         </button>
//       )}
//     </aside>
//   );
// }

// const Templates = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
//   const [templates, setTemplates] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [wishlist, setWishlist] = useState([]);
//   const navigate = useNavigate();

//   // Fetch templates from API
//   useEffect(() => {
//     const fetchTemplates = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        
//         let templatesData = [];
        
//         if (response.data.success && Array.isArray(response.data.products)) {
//           templatesData = response.data.products;
//         } else if (Array.isArray(response.data)) {
//           templatesData = response.data;
//         }

//         const formattedTemplates = templatesData.map(template => ({
//           id: template.id,
//           productName: template.productName || template.name,
//           productDescription: template.productDescription || template.description,
//           productPrice: parseFloat(template.productPrice || template.price),
//           productImage: template.productImage || template.image,
//           productCategory: template.productCategory || template.category,
//           productRating: parseFloat(template.productRating || 0),
//           updated_at: template.updated_at || new Date().toISOString(),
//           topFeatures: template.topFeatures || "",
//           requirements: template.requirements || ""
//         }));

//         setTemplates(formattedTemplates);
//         await loadWishlist();
//       } catch (err) {
//         console.error('Fetch error:', err);
//         setError(err.response?.data?.message || 'Failed to load templates');
//       } finally {
//         setLoading(false);
//       }
//     };

//     const loadWishlist = async () => {
//       try {
//         const token = localStorage.getItem('token');
        
//         if (!token) {
//           const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
//           setWishlist(guestWishlist);
//           return;
//         }

//         const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         const wishlistData = response.data.data || response.data.wishlist || [];
//         const templateIds = Array.isArray(wishlistData) 
//           ? wishlistData.map(item => item.product_id || item.id)
//           : [];

//         setWishlist(templateIds);
//         localStorage.setItem('wishlist', JSON.stringify(templateIds));
//       } catch (err) {
//         console.error('Failed to load wishlist:', err);
//         const fallbackWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
//         setWishlist(fallbackWishlist);
//       }
//     };

//     fetchTemplates();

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

//   const toggleWishlist = async (templateId) => {
//     try {
//       const token = localStorage.getItem('token');
//       const template = templates.find(t => t.id === templateId);
      
//       if (!template) throw new Error('Template not found');

//       if (!token) {
//         const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
//         const isInWishlist = guestWishlist.includes(templateId);
        
//         const updatedWishlist = isInWishlist
//           ? guestWishlist.filter(id => id !== templateId)
//           : [...guestWishlist, templateId];
        
//         localStorage.setItem('guestWishlist', JSON.stringify(updatedWishlist));
//         setWishlist(updatedWishlist);
        
//         swal({
//           title: isInWishlist ? "Removed!" : "Added!",
//           text: `${template.productName} has been ${isInWishlist ? 'removed from' : 'added to'} your wishlist`,
//           icon: "success",
//           timer: 2000
//         });
//         return;
//       }

//       const isInWishlist = wishlist.includes(templateId);
      
//       const response = isInWishlist
//         ? await axios.delete(`${API_BASE_URL}/api/wishlist/remove`, {
//             headers: { 
//               Authorization: `Bearer ${token}`,
//               'Content-Type': 'application/json'
//             },
//             data: { product_id: templateId }
//           })
//         : await axios.post(
//             `${API_BASE_URL}/api/wishlist/add`,
//             { product_id: templateId },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );

//       const wishlistData = response.data.data || response.data.wishlist || [];
//       const templateIds = Array.isArray(wishlistData) 
//         ? wishlistData.map(item => item.product_id || item.id)
//         : [];

//       setWishlist(templateIds);
//       localStorage.setItem('wishlist', JSON.stringify(templateIds));
      
//       swal({
//         title: isInWishlist ? "Removed!" : "Added!",
//         text: `${template.productName} has been ${isInWishlist ? 'removed from' : 'added to'} your wishlist`,
//         icon: "success",
//         timer: 2000,
//       });
//     } catch (err) {
//       console.error('Wishlist error:', err);
//       let errorMsg = err.response?.data?.error || err.message || "Failed to update wishlist";
      
//       if (err.response?.status === 401) {
//         errorMsg = "Please login to update your wishlist";
//         navigate('/login');
//       }
      
//       swal({
//         title: "Error",
//         text: errorMsg,
//         icon: "error"
//       });
//     }
//   };

//   const addToCart = async (template) => {
//     try {
//       const token = localStorage.getItem('token');
//       const userId = localStorage.getItem('userId') || 'guest';
      
//       if (!token) {
//         const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
//         const existingItem = guestCart.find(item => item.product_id === template.id);
        
//         if (existingItem) {
//           existingItem.quantity += 1;
//         } else {
//           guestCart.push({
//             product_id: template.id,
//             product_name: template.productName,
//             product_price: template.productPrice,
//             product_image: template.productImage,
//             quantity: 1
//           });
//         }
        
//         localStorage.setItem('guestCart', JSON.stringify(guestCart));
        
//         swal({
//           title: "Added to Cart!",
//           text: `${template.productName} has been added to your cart`,
//           icon: "success",
//           timer: 2000
//         });
//         return;
//       }

//       const response = await axios.post(
//         `${API_BASE_URL}/api/cart/add`,
//         {
//           product_id: template.id,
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
//           text: `${template.productName} has been added to your cart`,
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

//   const TemplateCard = ({ template }) => {
//     const screenshots = template.platformScreenShots 
//       ? JSON.parse(template.platformScreenShots) 
//       : [];
      
//     const mainImage = screenshots.length > 0 
//       ? `${API_BASE_URL}/uploads/${screenshots[0]}` 
//       : template.productImage 
//         ? `${API_BASE_URL}/uploads/${template.productImage}` 
//         : "https://via.placeholder.com/400";

//     return (
//       <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 flex flex-col sm:flex-row h-auto sm:h-[200px]">
//         <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 relative">
//           <img
//             src={mainImage}
//             alt={template.productName}
//             className="w-full h-full object-cover"
//             onError={(e) => {
//               e.target.onerror = null;
//               e.target.src = "https://via.placeholder.com/400";
//             }}
//           />
//           <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//             {template.productCategory || "Uncategorized"}
//           </span>
//           <button
//             onClick={() => toggleWishlist(template.id)}
//             className={`absolute top-3 right-3 p-1.5 rounded-full ${
//               wishlist.includes(template.id) ? 'bg-red-100 text-red-500' : 'bg-white text-gray-400'
//             } shadow-sm hover:shadow-md transition-all`}
//           >
//             <Heart 
//               className={`h-4 w-4 ${wishlist.includes(template.id) ? 'fill-current' : ''}`} 
//             />
//           </button>
//         </div>
//         <div className="flex-1 p-4 sm:p-6 flex flex-col gap-2 justify-between">
//           <div>
//             <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">
//               {template.productName}
//             </h3>
//             <p className="text-gray-600 text-sm mt-1 line-clamp-2">
//               {template.productDescription}
//             </p>
//             {template.topFeatures && (
//               <div className="flex flex-wrap gap-1 mt-1">
//                 {template.topFeatures.split(',').map((feature, idx) => (
//                   <span
//                     key={idx}
//                     className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded"
//                   >
//                     {feature.trim()}
//                   </span>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex flex-col justify-between items-end p-4 sm:p-6 bg-blue-50 border-t sm:border-t-0 sm:border-l border-blue-100 w-full sm:w-auto">
//           <div className="w-full flex justify-between items-start sm:block">
//             <span
//               className={`font-bold text-lg ${
//                 parseFloat(template.productPrice) === 0 ? "text-green-600" : "text-blue-700"
//               }`}
//             >
//               {parseFloat(template.productPrice) === 0 ? "Free" : `$${template.productPrice}`}
//             </span>
//           </div>
//           <div className="w-full flex justify-between items-center sm:block mt-2 sm:mt-0">
//             <div className="flex items-center gap-1">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <Star
//                   key={i}
//                   className={`w-4 h-4 ${
//                     i < Math.floor(template.productRating || 0) ? "text-yellow-400" : "text-gray-300"
//                   }`}
//                   fill={i < Math.floor(template.productRating || 0) ? "currentColor" : "none"}
//                 />
//               ))}
//             </div>
//             <p className="text-xs text-gray-400 mt-1 hidden sm:block">
//               Last Updated: {new Date(template.updated_at).toLocaleDateString()}
//             </p>
//           </div>
//           <div className="flex justify-between w-full sm:w-auto mt-3 sm:mt-0">
//             <button 
//               onClick={() => addToCart(template)}
//               className="p-2 text-gray-600 hover:text-blue-700"
//             >
//               <ShoppingCart size={20} />
//             </button>
//             <Link to={`/livepreview/${template.id}`}>
//               <button className="bg-[#087096] text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
//                 Live Preview
//               </button>
//             </Link>
//           </div>
//           <p className="text-xs text-gray-400 mt-1 sm:hidden w-full text-right">
//             Last Updated: {new Date(template.updated_at).toLocaleDateString()}
//           </p>
//         </div>
//       </div>
//     );
//   };

//   const filteredTemplates = filterTemplates(templates, filters, search);
//   const sortedTemplates = [...filteredTemplates].sort((a, b) => {
//     if (sort === "price_low")
//       return parseFloat(a.productPrice) - parseFloat(b.productPrice);
//     if (sort === "price_high")
//       return parseFloat(b.productPrice) - parseFloat(a.productPrice);
//     if (sort === "rating") return (b.productRating || 0) - (a.productRating || 0);
//     return new Date(b.updated_at) - new Date(a.updated_at);
//   });

//   const perPage = 6;
//   const totalPages = Math.ceil(sortedTemplates.length / perPage);
//   const paginatedTemplates = sortedTemplates.slice(
//     (page - 1) * perPage,
//     page * perPage
//   );

//   useEffect(() => {
//     setPage(1);
//   }, [filters, search, sort]);

//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8 flex justify-center items-center">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading templates...</p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8 flex justify-center items-center">
//           <div className="text-center">
//             <div className="text-red-500 mb-4">
//               <X size={48} className="mx-auto" />
//             </div>
//             <p className="text-lg text-gray-700">{error}</p>
//             <button 
//               onClick={() => window.location.reload()} 
//               className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               Try Again
//             </button>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8">
//         <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10">
//           Explore Templates
//         </h2>

//         <button
//           onClick={() => setMobileFiltersOpen(true)}
//           className="lg:hidden mb-4 w-full bg-white border border-gray-300 rounded-lg py-2 px-4 flex items-center justify-between font-medium text-gray-700"
//         >
//           <span>Filters</span>
//           <ChevronDown />
//         </button>

//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
//             <Search className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search templates..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full outline-none bg-transparent text-gray-700"
//             />
//           </div>
//           <div className="flex items-center gap-3">
//             <label htmlFor="sort" className="text-gray-600 text-sm font-medium">
//               Sort by:
//             </label>
//             <select
//               id="sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value)}
//               className="rounded border border-gray-300 px-2 py-1 text-gray-700 bg-white text-sm sm:text-base"
//             >
//               <option value="relevance">Newest</option>
//               <option value="price_low">Price: Low to High</option>
//               <option value="price_high">Price: High to Low</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>

//         <FilterSidebar
//           filters={filters}
//           setFilters={setFilters}
//           open={mobileFiltersOpen}
//           setOpen={setMobileFiltersOpen}
//           mobile={true}
//         />

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           <FilterSidebar
//             filters={filters}
//             setFilters={setFilters}
//             open={mobileFiltersOpen}
//             setOpen={setMobileFiltersOpen}
//             mobile={false}
//           />

//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {paginatedTemplates.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
//                 No templates found. Try different filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-4 sm:gap-6">
//                   {paginatedTemplates.map((template) => (
//                     <TemplateCard key={template.id} template={template} />
//                   ))}
//                 </div>
//                 {totalPages > 1 && (
//                   <div className="flex justify-center mt-6 gap-1 sm:gap-2">
//                     <button
//                       onClick={() => setPage(Math.max(1, page - 1))}
//                       disabled={page === 1}
//                       className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
//                     >
//                       &lt;
//                     </button>
//                     {Array.from({ length: Math.min(5, totalPages) }).map(
//                       (_, idx) => {
//                         let pageNum;
//                         if (totalPages <= 5) {
//                           pageNum = idx + 1;
//                         } else if (page <= 3) {
//                           pageNum = idx + 1;
//                         } else if (page >= totalPages - 2) {
//                           pageNum = totalPages - 4 + idx;
//                         } else {
//                           pageNum = page - 2 + idx;
//                         }

//                         return (
//                           <button
//                             key={idx}
//                             onClick={() => setPage(pageNum)}
//                             className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
//                               page === pageNum
//                                 ? "bg-[#086097] text-white"
//                                 : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
//                             }`}
//                           >
//                             {pageNum}
//                           </button>
//                         );
//                       }
//                     )}
//                     <button
//                       onClick={() => setPage(Math.min(totalPages, page + 1))}
//                       disabled={page === totalPages}
//                       className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
//                     >
//                       &gt;
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default Templates;





import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, X } from "lucide-react";
import { FiHeart } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import "animate.css";
import axios from "axios";
import swal from "sweetalert";

const API_BASE_URL = "http://localhost:3000";

const categories = [
  { name: "Ecommerce", count: 2 },
  { name: "Admin", count: 2 },
  { name: "Blog", count: 2 },
  { name: "Portfolio", count: 1 },
  { name: "SaaS", count: 1 },
  { name: "UI Kit", count: 1 },
  { name: "Authentication", count: 1 },
  { name: "Real Estate", count: 1 },
  { name: "Education", count: 1 },
  { name: "Restaurant", count: 1 },
  { name: "Social", count: 1 },
  { name: "Html5", count: 4 },
  { name: "CSS", count: 1 },
  { name: "WordPress", count: 2 },
  { name: "Mobile", count: 5 },
  { name: "PHP Scripts", count: 4 },
  { name: ".NET", count: 1 },
  { name: "Plugins", count: 2 },
  { name: "Apps", count: 5 },
  { name: "Edge Animated Templates", count: 4 },
];

const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" }
];

const ratingOptions = [5, 4, 3, 2, 1];

function filterTemplates(templates, filters, search) {
  return templates.filter((tpl) => {
    if (filters.category.length && !filters.category.includes(tpl.productCategory))
      return false;
    if (filters.price.length) {
      if (filters.price.includes("free") && parseFloat(tpl.productPrice) === 0)
        return true;
      if (filters.price.includes("paid") && parseFloat(tpl.productPrice) > 0)
        return true;
      return false;
    }
    if (
      filters.rating.length &&
      !filters.rating.includes(Math.floor(tpl.productRating || 0)))
      return false;
    if (
      search &&
      !tpl.productName.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });
}

function FilterSidebar({ filters, setFilters, open, setOpen, mobile }) {
  const handleCheckbox = (type, value) => {
    setFilters((prev) => {
      const arr = prev[type];
      return {
        ...prev,
        [type]: arr.includes(value)
          ? arr.filter((v) => v !== value)
          : [...arr, value],
      };
    });
  };

  return (
    <aside
      className={`${
        mobile
          ? `fixed inset-0 z-50 bg-white p-6 overflow-y-auto transform ${
              open ? "translate-x-0" : "-translate-x-full"
            } transition-transform duration-300 ease-in-out`
          : "hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft"
      }`}
    >
      {mobile && (
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Filter</h3>
          <button onClick={() => setOpen(false)} className="p-1">
            <X size={24} />
          </button>
        </div>
      )}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.name}
              className="flex items-center gap-2 cursor-pointer justify-between"
            >
              <div>
                <input
                  type="checkbox"
                  checked={filters.category.includes(cat.name)}
                  onChange={() => handleCheckbox("category", cat.name)}
                  className="accent-[#086097]"
                />
                <span className="text-gray-700 ml-2">{cat.name}</span>
              </div>
              <span className="text-xs text-gray-500">{cat.count}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mb-6 border-t pt-4 border-gray-200">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Price</h4>
        <div className="space-y-2">
          {priceOptions.map((p) => (
            <label
              key={p.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.price.includes(p.value)}
                onChange={() => handleCheckbox("price", p.value)}
                className="accent-[#086097]"
              />
              <span className="text-gray-700">{p.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="border-t pt-4 border-gray-200">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Rating</h4>
        <div className="space-y-2">
          {ratingOptions.map((r) => (
            <label key={r} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.rating.includes(r)}
                onChange={() => handleCheckbox("rating", r)}
                className="accent-[#086097]"
              />
              <span className="text-gray-700 flex items-center">
                {Array.from({ length: r }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 inline"
                    fill="currentColor"
                  />
                ))}
                &nbsp;{r} & up
              </span>
            </label>
          ))}
        </div>
      </div>
      {mobile && (
        <button
          onClick={() => setOpen(false)}
          className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium"
        >
          Apply Filters
        </button>
      )}
    </aside>
  );
}

const Templates = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Fetch templates from API
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/product/getAll`);
        
        let templatesData = [];
        
        if (response.data.success && Array.isArray(response.data.products)) {
          templatesData = response.data.products;
        } else if (Array.isArray(response.data)) {
          templatesData = response.data;
        }

        const formattedTemplates = templatesData.map(template => ({
          id: template.id,
          product_id: template.id,
          productName: template.productName || template.name,
          productDescription: template.productDescription || template.description,
          productPrice: parseFloat(template.productPrice || template.price),
          productImage: template.productImage || template.image,
          productCategory: template.productCategory || template.category,
          productRating: parseFloat(template.productRating || 0),
          updated_at: template.updated_at || new Date().toISOString(),
          topFeatures: template.topFeatures || "",
          requirements: template.requirements || "",
          platformScreenShots: template.platformScreenShots || ""
        }));

        setTemplates(formattedTemplates);
        await loadWishlist();
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.response?.data?.message || 'Failed to load templates');
      } finally {
        setLoading(false);
      }
    };

    const loadWishlist = async () => {
      try {
        if (!token) {
          const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
          setWishlist(guestWishlist);
          return;
        }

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
        localStorage.setItem('wishlist', JSON.stringify(productIds));
      } catch (err) {
        console.error('Failed to load wishlist:', err);
        const fallbackWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlist(fallbackWishlist);
      }
    };

    fetchTemplates();

    const handleStorageChange = (e) => {
      if (e.key === 'wishlist' || e.key === 'guestWishlist') {
        const updatedWishlist = JSON.parse(
          token ? localStorage.getItem('wishlist') || '[]' 
                : localStorage.getItem('guestWishlist') || '[]'
        );
        setWishlist(updatedWishlist);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [token]);

  const toggleWishlist = async (productId) => {
    try {
      const product = templates.find(p => p.id === productId);
      
      if (!product) {
        throw new Error('Product not found');
      }

      const isCurrentlyInWishlist = wishlist.includes(productId);
      
      // Optimistic UI update
      setWishlist(prev => 
        isCurrentlyInWishlist 
          ? prev.filter(id => id !== productId)
          : [...prev, productId]
      );

      swal({
        title: isCurrentlyInWishlist ? "Removed!" : "Added!",
        text: `${product.productName} has been ${isCurrentlyInWishlist ? 'removed from' : 'added to'} your wishlist`,
        icon: "success",
        timer: 2000
      });

      if (!token) {
        const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
        const updatedWishlist = isCurrentlyInWishlist
          ? guestWishlist.filter(id => id !== productId)
          : [...guestWishlist, productId];
        
        localStorage.setItem('guestWishlist', JSON.stringify(updatedWishlist));
        return;
      }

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

      const response = await axios.get(`${API_BASE_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const updatedWishlist = response.data?.data || response.data || [];
      const productIds = Array.isArray(updatedWishlist) 
        ? updatedWishlist.map(item => item.product_id || item.id)
        : [];

      setWishlist(productIds);
      localStorage.setItem('wishlist', JSON.stringify(productIds));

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

  const addToCart = async (template) => {
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId') ;
      
      if (!token) {
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
        const existingItem = guestCart.find(item => item.product_id === template.id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          guestCart.push({
            product_id: template.id,
            product_name: template.productName,
            product_price: template.productPrice,
            product_image: template.productImage,
            quantity: 1
          });
        }
        
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        
        swal({
          title: "Added to Cart!",
          text: `${template.productName} has been added to your cart`,
          icon: "success",
          timer: 2000
        });
        return;
      }

      const response = await axios.post(
        `${API_BASE_URL}/api/cart/add`,
        {
          product_id: template.id,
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
          text: `${template.productName} has been added to your cart`,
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

  const TemplateCard = ({ template }) => {
    const screenshots = template.platformScreenShots 
      ? JSON.parse(template.platformScreenShots) 
      : [];
      
    const mainImage = screenshots.length > 0 
      ? `${API_BASE_URL}/uploads/${screenshots[0]}` 
      : template.productImage 
        ? `${API_BASE_URL}/uploads/${template.productImage}` 
        : "https://via.placeholder.com/400";

    return (
      <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 flex flex-col sm:flex-row h-auto sm:h-[200px]">
        <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 relative">
          <img
            src={mainImage}
            alt={template.productName}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/400";
            }}
          />
          <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
            {template.productCategory || "Uncategorized"}
          </span>
          <button
            onClick={() => toggleWishlist(template.id)}
            className={`absolute top-3 right-3 p-1.5 rounded-full ${
              wishlist.includes(template.id) ? 'bg-red-100 text-red-500' : 'bg-white text-gray-400'
            } shadow-sm hover:shadow-md transition-all`}
          >
            <FiHeart 
              className={`h-4 w-4 ${wishlist.includes(template.id) ? 'fill-current' : ''}`} 
            />
          </button>
        </div>
        <div className="flex-1 p-4 sm:p-6 flex flex-col gap-2 justify-between">
          <div>
            <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">
              {template.productName}
            </h3>
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
              {template.productDescription}
            </p>
            {template.topFeatures && (
              <div className="flex flex-wrap gap-1 mt-1">
                {template.topFeatures.split(',').map((feature, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded"
                  >
                    {feature.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col justify-between items-end p-4 sm:p-6 bg-blue-50 border-t sm:border-t-0 sm:border-l border-blue-100 w-full sm:w-auto">
          <div className="w-full flex justify-between items-start sm:block">
            <span
              className={`font-bold text-lg ${
                parseFloat(template.productPrice) === 0 ? "text-green-600" : "text-blue-700"
              }`}
            >
              {parseFloat(template.productPrice) === 0 ? "Free" : `$${template.productPrice}`}
            </span>
          </div>
          <div className="w-full flex justify-between items-center sm:block mt-2 sm:mt-0">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(template.productRating || 0) ? "text-yellow-400" : "text-gray-300"
                  }`}
                  fill={i < Math.floor(template.productRating || 0) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1 hidden sm:block">
              Last Updated: {new Date(template.updated_at).toLocaleDateString()}
            </p>
          </div>
          <div className="flex justify-between w-full sm:w-auto mt-3 sm:mt-0">
            <button 
              onClick={() => addToCart(template)}
              className="p-2 text-gray-600 hover:text-blue-700"
            >
              <ShoppingCart size={20} />
            </button>
            <Link to={`/livepreview/${template.id}`}>
              <button className="bg-[#087096] text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
                Live Preview
              </button>
            </Link>
          </div>
          <p className="text-xs text-gray-400 mt-1 sm:hidden w-full text-right">
            Last Updated: {new Date(template.updated_at).toLocaleDateString()}
          </p>
        </div>
      </div>
    );
  };

  const filteredTemplates = filterTemplates(templates, filters, search);
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sort === "price_low")
      return parseFloat(a.productPrice) - parseFloat(b.productPrice);
    if (sort === "price_high")
      return parseFloat(b.productPrice) - parseFloat(a.productPrice);
    if (sort === "rating") return (b.productRating || 0) - (a.productRating || 0);
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  const perPage = 6;
  const totalPages = Math.ceil(sortedTemplates.length / perPage);
  const paginatedTemplates = sortedTemplates.slice(
    (page - 1) * perPage,
    page * perPage
  );

  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8 flex justify-center items-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading templates...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8 flex justify-center items-center">
          <div className="text-center">
            <div className="text-red-500 mb-4">
              <X size={48} className="mx-auto" />
            </div>
            <p className="text-lg text-gray-700">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10">
          Explore Templates
        </h2>

        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="lg:hidden mb-4 w-full bg-white border border-gray-300 rounded-lg py-2 px-4 flex items-center justify-between font-medium text-gray-700"
        >
          <span>Filters</span>
          <ChevronDown />
        </button>

        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none bg-transparent text-gray-700"
            />
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-gray-600 text-sm font-medium">
              Sort by:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded border border-gray-300 px-2 py-1 text-gray-700 bg-white text-sm sm:text-base"
            >
              <option value="relevance">Newest</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          open={mobileFiltersOpen}
          setOpen={setMobileFiltersOpen}
          mobile={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            open={mobileFiltersOpen}
            setOpen={setMobileFiltersOpen}
            mobile={false}
          />

          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {paginatedTemplates.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No templates found. Try different filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  {paginatedTemplates.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center mt-6 gap-1 sm:gap-2">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                    >
                      &lt;
                    </button>
                    {Array.from({ length: Math.min(5, totalPages) }).map(
                      (_, idx) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = idx + 1;
                        } else if (page <= 3) {
                          pageNum = idx + 1;
                        } else if (page >= totalPages - 2) {
                          pageNum = totalPages - 4 + idx;
                        } else {
                          pageNum = page - 2 + idx;
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => setPage(pageNum)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                              page === pageNum
                                ? "bg-[#086097] text-white"
                                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      }
                    )}
                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                    >
                      &gt;
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Templates;