// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const templates = [
//   {
//     id: 1,
//     name: "Modern Dashboard",
//     description: "A sleek dashboard UI kit for SaaS and admin panels.",
//     price: "$29.00",
//     image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     id: 2,
//     name: "E-commerce Storefront",
//     description: "Beautiful UI kit for online stores and product pages.",
//     price: "$39.00",
//     image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     id: 3,
//     name: "Portfolio Website",
//     description: "Minimal and elegant portfolio template for designers.",
//     price: "$19.00",
//     image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     id: 4,
//     name: "Mobile App UI",
//     description: "Clean mobile app screens for iOS and Android projects.",
//     price: "$25.00",
//     image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=500&q=80",
//   },
// ];

// const banners = [
//   {
//     id: 1,
//     title: "Premium UI Templates",
//     subtitle: "Save more on high-quality UI/UX designs for your apps.",
//     image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 2,
//     title: "Modern Web Designs",
//     subtitle: "Trendy, ready-to-use templates for modern websites.",
//     image: "https://images.unsplash.com/photo-1581090700227-1e8e06b2f18d?auto=compress&cs=tinysrgb&w=1200&q=80",
//   },
// ];

// const UiTemplates = () => {
//   const navigate = useNavigate();

//   const handleBuy = (id) => {
//     navigate(`/buy?id=${id}`);
//   };

//   return (
//     <div className="bg-gray-50 mt-[80px] min-h-screen">
//       <Navbar />

//       {/* Banner Carousel */}
//       <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8">
//         <div className="flex w-full h-48 md:h-64">
//           {banners.map((banner) => (
//             <div
//               key={banner.id}
//               className="w-full flex-shrink-0 relative group"
//             >
//               <img
//                 src={banner.image}
//                 alt={banner.title}
//                 className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 text-center text-white">
//                 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
//                   {banner.title}
//                 </h2>
//                 <p className="text-sm sm:text-base md:text-lg group-hover:text-yellow-200 transition-colors">
//                   {banner.subtitle}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Templates Grid */}
//       <div className="container mx-auto px-4 py-8">
//         <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 animate-fadeInUp">
//           UI/UX Templates for Developers
//         </h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {templates.map((template) => (
//             <div
//               key={template.id}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
//             >
//               <div className="relative overflow-hidden h-40">
//                 <img
//                   src={template.image}
//                   alt={template.name}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                 />
//               </div>
//               <div className="p-4">
//                 <h3 className="font-bold text-lg mb-2 group-hover:text-violet-600 transition-colors">
//                   {template.name}
//                 </h3>
//                 <p className="text-gray-700 text-sm mb-3">
//                   {template.description}
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <span className="font-bold text-gray-800">
//                     {template.price}
//                   </span>
//                   <button
//                     onClick={() => handleBuy(template.id)}
//                     className="bg-[#087096] cursor-pointer hover:bg-violet-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md"
//                   >
//                    Live Preview
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default UiTemplates;


// import React, { useState, useEffect } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { ShoppingCart, Star, Search, ChevronDown, ChevronUp } from "lucide-react";

// // --- Data ---
// const apps = [
//   {
//     id: 1,
//     name: "TaskMaster iOS App",
//     description: "A productivity app for managing tasks with reminders and cloud sync.",
//     price: "$4.99",
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Productivity",
//     isFree: false,
//     rating: 5,
//     sales: 200,
//     tags: ["tasks", "productivity", "ios"],
//   },
//   {
//     id: 2,
//     name: "PixelQuest Android Game",
//     description: "An addictive retro-style 2D platformer game for Android.",
//     price: "$2.99",
//     image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Gaming",
//     isFree: false,
//     rating: 4,
//     sales: 150,
//     tags: ["game", "android", "platformer"],
//   },
//   {
//     id: 3,
//     name: "DailyJournal iOS App",
//     description: "A free journaling app with mood tracking and photo uploads.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Lifestyle",
//     isFree: true,
//     rating: 4,
//     sales: 300,
//     tags: ["journal", "lifestyle", "free"],
//   },
//   {
//     id: 4,
//     name: "FitTrack Android App",
//     description: "A fitness app with workout plans and calorie tracking.",
//     price: "$9.99",
//     image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Fitness",
//     isFree: false,
//     rating: 5,
//     sales: 120,
//     tags: ["fitness", "android", "workout"],
//   },
//   {
//     id: 5,
//     name: "PropertyFinder iOS App",
//     description: "A real estate app for browsing properties with map integration.",
//     price: "$6.99",
//     image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Real Estate",
//     isFree: false,
//     rating: 4,
//     sales: 90,
//     tags: ["real estate", "ios", "map"],
//   },
//   {
//     id: 6,
//     name: "NewsBit Android App",
//     description: "A news app with personalized feeds and offline reading.",
//     price: "$3.99",
//     image: "https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "News",
//     isFree: false,
//     rating: 5,
//     sales: 180,
//     tags: ["news", "android", "personalized"],
//   },
//   {
//     id: 7,
//     name: "Foodie iOS App",
//     description: "A recipe app with meal planning and grocery lists.",
//     price: "$5.99",
//     image: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Lifestyle",
//     isFree: false,
//     rating: 4,
//     sales: 100,
//     tags: ["recipes", "lifestyle", "ios"],
//   },
//   {
//     id: 8,
//     name: "EduLearn Android App",
//     description: "An educational app with courses and quizzes for students.",
//     price: "$12.99",
//     image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Education",
//     isFree: false,
//     rating: 5,
//     sales: 130,
//     tags: ["education", "android", "courses"],
//   },
//   {
//     id: 9,
//     name: "Eventify iOS App",
//     description: "An event planning app with ticketing and calendar sync.",
//     price: "$7.99",
//     image: "https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Events",
//     isFree: false,
//     rating: 4,
//     sales: 80,
//     tags: ["events", "ios", "ticketing"],
//   },
//   {
//     id: 10,
//     name: "MinimalNotes Android App",
//     description: "A free minimalist note-taking app with offline support.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
//     category: "Productivity",
//     isFree: true,
//     rating: 4,
//     sales: 250,
//     tags: ["notes", "productivity", "free"],
//   },
//   {
//     id: 11,
//     name: "TravelBuddy iOS App",
//     description: "A travel app for itinerary planning and local guides.",
//     price: "$8.99",
//     image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Travel",
//     isFree: false,
//     rating: 5,
//     sales: 110,
//     tags: ["travel", "ios", "itinerary"],
//   },
//   {
//     id: 12,
//     name: "BudgetTrack Android App",
//     description: "A finance app for budgeting and expense tracking.",
//     price: "$6.99",
//     image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Finance",
//     isFree: false,
//     rating: 5,
//     sales: 140,
//     tags: ["finance", "android", "budget"],
//   },
// ];

// const categories = [
//   { name: "Productivity", count: 2 },
//   { name: "Gaming", count: 1 },
//   { name: "Lifestyle", count: 2 },
//   { name: "Fitness", count: 1 },
//   { name: "Real Estate", count: 1 },
//   { name: "News", count: 1 },
//   { name: "Education", count: 1 },
//   { name: "Events", count: 1 },
//   { name: "Travel", count: 1 },
//   { name: "Finance", count: 1 },
// ];

// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];

// const ratingOptions = [5, 4, 3, 2, 1];

// // --- Filter Logic ---
// function filterApps(apps, filters, search) {
//   return apps.filter((app) => {
//     if (filters.category.length && !filters.category.includes(app.category)) return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && app.isFree) return true;
//       if (filters.price.includes("paid") && !app.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(app.rating)) return false;
//     if (search && !app.name.toLowerCase().includes(search.toLowerCase())) return false;
//     return true;
//   });
// }

// // --- Filter Sidebar Component ---
// function FilterSidebar({ filters, setFilters, open, setOpen }) {
//   const handleCheckbox = (type, value) => {
//     setFilters((prev) => {
//       const arr = prev[type];
//       return {
//         ...prev,
//         [type]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
//       };
//     });
//   };

//   return (
//     <aside className="hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft">
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-xl font-bold text-gray-800">Filter</h3>
//         <button className="lg:hidden" onClick={() => setOpen(!open)}>
//           {open ? <ChevronUp /> : <ChevronDown />}
//         </button>
//       </div>
//       {/* Category */}
//       <div className="mb-6">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
//         <div className="space-y-2">
//           {categories.map((cat) => (
//             <label key={cat.name} className="flex items-center gap-2 cursor-pointer justify-between">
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
//       {/* Price */}
//       <div className="mb-6 border-t pt-4 border-gray-200">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Price</h4>
//         <div className="space-y-2">
//           {priceOptions.map((p) => (
//             <label key={p.value} className="flex items-center gap-2 cursor-pointer">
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
//       {/* Rating */}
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
//                   <Star key={i} className="w-4 h-4 text-yellow-400 inline" fill="currentColor" />
//                 ))}
//                  {r} & up
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </aside>
//   );
// }
// // --- App Card Component ---
// const AppCard = ({ app }) => (
//   <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-[200px] flex flex-col md:flex-row">
//     {/* Image */}
//     <div className="h-32 md:h-auto flex-shrink-0 relative">
//       <img
//         src={app.image}
//         alt={app.name}
//         className="h-full object-cover transition-transform duration-300 group-hover:scale-105"
//       />
//       <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//         {app.category}
//       </span>
//     </div>
//     {/* Card Content */}
//     <div className="flex-1 p-6 flex flex-col gap-2 justify-between">
//       <div>
//         <h3 className="font-bold text-xl text-blue-900 truncate">{app.name}</h3>
//         <p className="text-gray-600 text-sm mt-1">{app.description}</p>
//         <p className="text-sm text-gray-700">Version: 1.2.3</p>
//         <p className="text-sm text-gray-700">Platform: {app.tags.includes("ios") ? "iOS" : "Android"}</p>
//         <div className="flex flex-wrap gap-1">
//           {app.tags.map((tag, idx) => (
//             <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//     <div className="flex flex-col justify-between items-end p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
//       <span className={`font-bold text-lg ${app.isFree ? "text-green-600" : "text-blue-700"}`}>
//         {app.price}
//       </span>
//       <span className="text-xs text-gray-500 mt-1">({app.sales} downloads)</span>
//       <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//         <span className="flex gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${i < app.rating ? "text-yellow-400" : "text-gray-300"}`}
//               fill="currentColor"
//             />
//           ))}
//         </span>
//       </div>
//       <p className="text-xs text-gray-400 mt-1">Last Updated: 11th June 2025</p>
//       <div className="flex">
//         <ShoppingCart size={25} className="mt-5 mr-3" />
//         <button className="mt-3 bg-[#087096] cursor-pointer text-white rounded-full px-4 py-2 text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
//           View Details
//         </button>
//       </div>
//     </div>
//   </div>
// );

// // --- Main Component ---
// const UiTemplates = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [open, setOpen] = useState(false);

//   const filteredApps = filterApps(apps, filters, search);
//   const sortedApps = [...filteredApps].sort((a, b) => {
//     if (sort === "price_low") return parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", ""));
//     if (sort === "price_high") return parseFloat(b.price.replace("$", "")) - parseFloat(a.price.replace("$", ""));
//     if (sort === "sales") return b.sales - a.sales;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
//   });

//   const perPage = 4;
//   const totalPages = Math.ceil(sortedApps.length / perPage);
//   const paginatedApps = sortedApps.slice((page - 1) * perPage, page * perPage);

//   useEffect(() => {
//     setPage(1);
//   }, [filters, search, sort]);

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[85px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
//         <h2 className="text-center text-4xl font-bold mb-10">Popular UI/UX Templates</h2>
//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
//             <Search className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search mobile apps..."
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
//               className="rounded border border-gray-300 px-2 py-1 text-gray-700 bg-white"
//             >
//               <option value="relevance">Relevance</option>
//               <option value="price_low">Price: Low to High</option>
//               <option value="price_high">Price: High to Low</option>
//               <option value="sales">Most Downloaded</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           <FilterSidebar filters={filters} setFilters={setFilters} open={open} setOpen={setOpen} />
//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {paginatedApps.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
//                 No apps found. Try different filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-7">
//                   {paginatedApps.map((app) => (
//                     <AppCard key={app.id} app={app} />
//                   ))}
//                 </div>
//                 {totalPages > 1 && (
//                   <div className="flex justify-center mt-8 gap-2">
//                     {Array.from({ length: totalPages }).map((_, idx) => (
//                       <button
//                         key={idx}
//                         onClick={() => setPage(idx + 1)}
//                         className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
//                           page === idx + 1
//                             ? "bg-[#086097] text-white"
//                             : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
//                         }`}
//                       >
//                         {idx + 1}
//                       </button>
//                     ))}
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

// export default  UiTemplates;


import React, { useState, useEffect } from "react";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp } from "lucide-react";

// --- Data ---
const apps = [
  {
    id: 1,
    name: "TaskMaster iOS App",
    description: "A productivity app for managing tasks with reminders and cloud sync.",
    price: "$4.99",
    image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Productivity",
    isFree: false,
    rating: 5,
    sales: 200,
    tags: ["tasks", "productivity", "ios"],
  },
  {
    id: 2,
    name: "PixelQuest Android Game",
    description: "An addictive retro-style 2D platformer game for Android.",
    price: "$2.99",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Gaming",
    isFree: false,
    rating: 4,
    sales: 150,
    tags: ["game", "android", "platformer"],
  },
  {
    id: 3,
    name: "DailyJournal iOS App",
    description: "A free journaling app with mood tracking and photo uploads.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Lifestyle",
    isFree: true,
    rating: 4,
    sales: 300,
    tags: ["journal", "lifestyle", "free"],
  },
  {
    id: 4,
    name: "FitTrack Android App",
    description: "A fitness app with workout plans and calorie tracking.",
    price: "$9.99",
    image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Fitness",
    isFree: false,
    rating: 5,
    sales: 120,
    tags: ["fitness", "android", "workout"],
  },
  {
    id: 5,
    name: "PropertyFinder iOS App",
    description: "A real estate app for browsing properties with map integration.",
    price: "$6.99",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Real Estate",
    isFree: false,
    rating: 4,
    sales: 90,
    tags: ["real estate", "ios", "map"],
  },
  {
    id: 6,
    name: "NewsBit Android App",
    description: "A news app with personalized feeds and offline reading.",
    price: "$3.99",
    image: "https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "News",
    isFree: false,
    rating: 5,
    sales: 180,
    tags: ["news", "android", "personalized"],
  },
  {
    id: 7,
    name: "Foodie iOS App",
    description: "A recipe app with meal planning and grocery lists.",
    price: "$5.99",
    image: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Lifestyle",
    isFree: false,
    rating: 4,
    sales: 100,
    tags: ["recipes", "lifestyle", "ios"],
  },
  {
    id: 8,
    name: "EduLearn Android App",
    description: "An educational app with courses and quizzes for students.",
    price: "$12.99",
    image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Education",
    isFree: false,
    rating: 5,
    sales: 130,
    tags: ["education", "android", "courses"],
  },
  {
    id: 9,
    name: "Eventify iOS App",
    description: "An event planning app with ticketing and calendar sync.",
    price: "$7.99",
    image: "https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Events",
    isFree: false,
    rating: 4,
    sales: 80,
    tags: ["events", "ios", "ticketing"],
  },
  {
    id: 10,
    name: "MinimalNotes Android App",
    description: "A free minimalist note-taking app with offline support.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    category: "Productivity",
    isFree: true,
    rating: 4,
    sales: 250,
    tags: ["notes", "productivity", "free"],
  },
  {
    id: 11,
    name: "TravelBuddy iOS App",
    description: "A travel app for itinerary planning and local guides.",
    price: "$8.99",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Travel",
    isFree: false,
    rating: 5,
    sales: 110,
    tags: ["travel", "ios", "itinerary"],
  },
  {
    id: 12,
    name: "BudgetTrack Android App",
    description: "A finance app for budgeting and expense tracking.",
    price: "$6.99",
    image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Finance",
    isFree: false,
    rating: 5,
    sales: 140,
    tags: ["finance", "android", "budget"],
  },
];

const categories = [
  { name: "Productivity", count: 2 },
  { name: "Gaming", count: 1 },
  { name: "Lifestyle", count: 2 },
  { name: "Fitness", count: 1 },
  { name: "Real Estate", count: 1 },
  { name: "News", count: 1 },
  { name: "Education", count: 1 },
  { name: "Events", count: 1 },
  { name: "Travel", count: 1 },
  { name: "Finance", count: 1 },
];

const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];

const ratingOptions = [5, 4, 3, 2, 1];

// --- Filter Logic ---
function filterApps(apps, filters, search) {
  return apps.filter((app) => {
    if (filters.category.length && !filters.category.includes(app.category)) return false;
    if (filters.price.length) {
      if (filters.price.includes("free") && app.isFree) return true;
      if (filters.price.includes("paid") && !app.isFree) return true;
      return false;
    }
    if (filters.rating.length && !filters.rating.includes(app.rating)) return false;
    if (search && !app.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

// --- Filter Sidebar Component ---
function FilterSidebar({ filters, setFilters, open, setOpen }) {
  const handleCheckbox = (type, value) => {
    setFilters((prev) => {
      const arr = prev[type];
      return {
        ...prev,
        [type]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  return (
    <aside className={`${open ? 'block' : 'hidden'} lg:block w-full lg:w-64 bg-white shadow rounded-xl p-6 h-fit lg:self-start lg:sticky lg:top-[100px] border border-gray-200 animate__animated animate__fadeInLeft`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Filter</h3>
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>
      
      {/* Category */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.name} className="flex items-center gap-2 cursor-pointer justify-between">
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
      
      {/* Price */}
      <div className="mb-6 border-t pt-4 border-gray-200">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Price</h4>
        <div className="space-y-2">
          {priceOptions.map((p) => (
            <label key={p.value} className="flex items-center gap-2 cursor-pointer">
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
      
      {/* Rating */}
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
                  <Star key={i} className="w-4 h-4 text-yellow-400 inline" fill="currentColor" />
                ))}
                &nbsp;{r} & up
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

// --- App Card Component ---
const AppCard = ({ app }) => (
  <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto md:h-[200px] flex flex-col md:flex-row">
    {/* Image */}
    <div className="h-48 md:h-full md:w-1/3 flex-shrink-0 relative">
      <img
        src={app.image}
        alt={app.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
        {app.category}
      </span>
    </div>
    
    {/* Card Content */}
    <div className="flex-1 p-4 md:p-6 flex flex-col gap-2 justify-between">
      <div>
        <h3 className="font-bold text-lg md:text-xl text-blue-900 truncate">{app.name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{app.description}</p>
        <p className="text-xs md:text-sm text-gray-700">Platform: {app.tags.includes("ios") ? "iOS" : "Android"}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {app.tags.map((tag, idx) => (
            <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
    
    {/* Right Sidebar */}
    <div className="flex flex-row md:flex-col justify-between items-start md:items-end p-4 md:p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
      <div className="flex flex-col items-start md:items-end">
        <span className={`font-bold text-md md:text-lg ${app.isFree ? "text-green-600" : "text-blue-700"}`}>
          {app.price}
        </span>
        <span className="text-xs text-gray-500 mt-1">({app.sales} downloads)</span>
        <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < app.rating ? "text-yellow-400" : "text-gray-300"}`}
                fill="currentColor"
              />
            ))}
          </span>
        </div>
      </div>
      <div className="flex gap-2 mt-2 md:mt-4">
        <ShoppingCart size={20} className="text-blue-600 cursor-pointer hover:text-blue-800" />
        <button className="bg-[#087096] text-white rounded-full px-4 py-1 text-sm font-semibold hover:bg-blue-700 transition">
          View Details
        </button>
      </div>
    </div>
  </div>
);

// --- Main Component ---
const UiTemplates = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredApps = filterApps(apps, filters, search);
  const sortedApps = [...filteredApps].sort((a, b) => {
    if (sort === "price_low") return parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", ""));
    if (sort === "price_high") return parseFloat(b.price.replace("$", "")) - parseFloat(a.price.replace("$", ""));
    if (sort === "sales") return b.sales - a.sales;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const perPage = 4;
  const totalPages = Math.ceil(sortedApps.length / perPage);
  const paginatedApps = sortedApps.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[160px] sm:mt-[80px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10">Popular UI/UX Templates</h2>
        
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
           <button 
                    className="lg:hidden mb-4 flex items-center justify-between w-full bg-white px-4 py-3 rounded-lg shadow border border-gray-200"
                    onClick={() => setSidebarOpen(true)}
                  >
                    <span>Filters</span>
                    <ChevronDown />
                  </button>
          <div className="flex items-center w-full bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search mobile apps..."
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
              className="rounded border border-gray-300 px-2 py-1 text-gray-700 bg-white"
            >
              <option value="relevance">Relevance</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="sales">Most Downloaded</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/4">
            <FilterSidebar 
              filters={filters} 
              setFilters={setFilters} 
              open={sidebarOpen}
              setOpen={setSidebarOpen}
            />
          </div>
          
          <div className="w-full lg:w-3/4 flex flex-col gap-6">
            {paginatedApps.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No apps found. Try different filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5">
                  {paginatedApps.map((app) => (
                    <AppCard key={app.id} app={app} />
                  ))}
                </div>
                
                {totalPages > 1 && (
                  <div className="flex justify-center mt-8 gap-2">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPage(idx + 1)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                          page === idx + 1
                            ? "bg-[#086097] text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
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

export default UiTemplates;