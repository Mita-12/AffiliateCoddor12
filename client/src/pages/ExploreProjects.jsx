
// import React, { useState, useEffect } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import {
//   ShoppingCart,
//   Star,
//   Search,
//   ChevronDown,
//   ChevronUp,
//   X,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";

 

// const templates = [
//   {
//     id: "1",
//     title: "Real-Time Stock Tracker",
//     shortDescription: "A .NET 8 and React-based app for tracking stock prices in real time.",
//     language: "C#, JavaScript",
//     license: "MIT",
//     price: 49,
//     image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
//     rating: 4.8,
//     numReviews: 32,
//     seller: "Fred Song",
//     category: "Finance",
//     isFree: false,
//     tags: ["stocks", "real-time"]
//   },
//   {
//     id: "2",
//     title: "Sudoku Solver",
//     shortDescription: "A fast, interactive Sudoku puzzle solver and generator.",
//     language: "Python",
//     license: "GPL-3.0",
//     price: 0,
//     image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
//     rating: 4.5,
//     numReviews: 18,
//     seller: "freeCodeCamp",
//     category: "Game",
//     isFree: true,
//     tags: ["sudoku", "puzzle"]
//   },
//   {
//     id: "3",
//     title: "Personal Portfolio Template",
//     shortDescription: "A responsive web developer portfolio built with React and Bootstrap.",
//     language: "JavaScript",
//     license: "MIT",
//     price: 15,
//     image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
//     rating: 4.9,
//     numReviews: 45,
//     seller: "Anurag Gahrat",
//     category: "Portfolio",
//     isFree: false,
//     tags: ["portfolio", "responsive"]
//   },
//   {
//     id: "4",
//     title: "Real-Time Analytics Dashboard",
//     shortDescription: "A Next.js dashboard for streaming and visualizing live data.",
//     language: "JavaScript, SQL",
//     license: "Commercial",
//     price: 99,
//     image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
//     rating: 4.7,
//     numReviews: 27,
//     seller: "Tinybird",
//     category: "Admin Dashboard",
//     isFree: false,
//     tags: ["dashboard", "analytics"]
//   },
//   {
//     id: "5",
//     title: "Metric-Imperial Converter",
//     shortDescription: "Convert between metric and imperial units with a simple API.",
//     language: "Node.js",
//     license: "MIT",
//     price: 0,
//     image: "https://images.unsplash.com/photo-1465101178521-c1a9136a3e16?auto=format&fit=crop&w=400&q=80",
//     rating: 4.4,
//     numReviews: 21,
//     seller: "freeCodeCamp",
//     category: "Utility",
//     isFree: true,
//     tags: ["conversion", "API"]
//   },
//   {
//     id: "7",
//     title: "Restaurant PHP Template",
//     shortDescription: "Restaurant site with menu management and online reservation.",
//     language: "PHP",
//     license: "Commercial",
//     price: 21.99,
//     image: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 20,
//     seller: "TemplateMart",
//     category: "Portfolio",
//     isFree: false,
//     tags: ["restaurant", "menu", "reservation"]
//   },
//   {
//     id: "8",
//     title: "Learning Management PHP Template",
//     shortDescription: "LMS with courses, quizzes, and student dashboard.",
//     language: "PHP",
//     license: "Commercial",
//     price: 49.99,
//     image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 5,
//     numReviews: 30,
//     seller: "TemplateMart",
//     category: "Admin Dashboard",
//     isFree: false,
//     tags: ["lms", "courses", "students"]
//   },
//   {
//     id: "9",
//     title: "Event Booking PHP Template",
//     shortDescription: "Event booking platform with calendar and payment integration.",
//     language: "PHP",
//     license: "Commercial",
//     price: 27.99,
//     image: "https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 17,
//     seller: "TemplateMart",
//     category: "Ecommerce",
//     isFree: false,
//     tags: ["event", "booking", "calendar"]
//   },
//   {
//     id: "10",
//     title: "Minimal Blog PHP Template",
//     shortDescription: "A minimal and clean blog template for writers.",
//     language: "PHP",
//     license: "MIT",
//     price: 0,
//     image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 22,
//     seller: "OpenBlog",
//     category: "Blog",
//     isFree: true,
//     tags: ["minimal", "blog", "free"]
//   },
//   {
//     id: "11",
//     title: "Corporate Portfolio PHP Template",
//     shortDescription: "Corporate style portfolio for agencies and businesses.",
//     language: "PHP",
//     license: "Commercial",
//     price: 25.99,
//     image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 5,
//     numReviews: 25,
//     seller: "TemplateMart",
//     category: "Portfolio",
//     isFree: false,
//     tags: ["corporate", "portfolio", "agency"]
//   },
//   {
//     id: "12",
//     title: "Analytics Dashboard PHP Template",
//     shortDescription: "Advanced analytics dashboard with charts and reports.",
//     language: "PHP",
//     license: "Commercial",
//     price: 44.99,
//     image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 5,
//     numReviews: 28,
//     seller: "TemplateMart",
//     category: "Admin Dashboard",
//     isFree: false,
//     tags: ["analytics", "dashboard", "charts"]
//   },
//   {
//     id: "13",
//     title: "Ecommerce PHP Template",
//     shortDescription: "A fully responsive ecommerce template with cart and checkout.",
//     language: "PHP",
//     license: "Commercial",
//     price: 29.99,
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 5,
//     numReviews: 32,
//     seller: "TemplateMart",
//     category: "Ecommerce",
//     isFree: false,
//     tags: ["cart", "checkout", "responsive"]
//   },
//   {
//     id: "14",
//     title: "Portfolio PHP Template",
//     shortDescription: "Modern portfolio template with project showcase.",
//     language: "PHP",
//     license: "MIT",
//     price: 19.99,
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 20,
//     seller: "TemplateMart",
//     category: "Portfolio",
//     isFree: false,
//     tags: ["portfolio", "modern"]
//   },
//   {
//     id: "15",
//     title: "Blog PHP Template",
//     shortDescription: "Clean blog template with comment system and categories.",
//     language: "PHP",
//     license: "MIT",
//     price: 0,
//     image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 35,
//     seller: "OpenBlog",
//     category: "Blog",
//     isFree: true,
//     tags: ["blog", "comments", "free"]
//   },
//   {
//     id: "16",
//     title: "Admin Dashboard PHP Template",
//     shortDescription: "Admin panel with user management and analytics.",
//     language: "PHP",
//     license: "Commercial",
//     price: 39.99,
//     image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 5,
//     numReviews: 24,
//     seller: "TemplateMart",
//     category: "Admin Dashboard",
//     isFree: false,
//     tags: ["admin", "dashboard", "analytics"]
//   },
//   {
//     id: "17",
//     title: "Real Estate PHP Template",
//     shortDescription: "Property listing template with map integration and agent profiles.",
//     language: "PHP",
//     license: "Commercial",
//     price: 34.99,
//     image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 4,
//     numReviews: 26,
//     seller: "TemplateMart",
//     category: "Ecommerce",
//     isFree: false,
//     tags: ["real estate", "property", "map"]
//   }
// ];


// const categories = [
//    { name: "Finance", count: 5 },
//    { name: "Game", count: 5 },
//    { name: "Portfolio", count: 5 },
//   { name: "JavaScript", count: 5 },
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
//   { label: "Paid", value: "paid" },
// ];

// const ratingOptions = [5, 4, 3, 2, 1];

// function filterTemplates(templates, filters, search) {
//   return templates.filter((tpl) => {
//     if (filters.category.length && !filters.category.includes(tpl.category))
//       return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && tpl.isFree) return true;
//       if (filters.price.includes("paid") && !tpl.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(tpl.rating))
//       return false;
//     if (search && !tpl.name.toLowerCase().includes(search.toLowerCase()))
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
//       {/* Category */}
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
//       {/* Price */}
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

// const TemplateCard = ({ template }) => (
    
 
  
//   <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 flex flex-col sm:flex-row h-auto sm:h-[200px]">
//     {/* Image */}
//     <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 relative">
//       <img
//         src={template.image}
//         alt={template.name}
//         className="w-full h-full object-cover"
//       />
//       {/* Category badge */}
//       <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//         {template.category}
//       </span>
//     </div>
//     {/* Card Content */}
//     <div className="flex-1 p-4 sm:p-6 flex flex-col gap-2 justify-between">
//       <div>
//         <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">
//           {template.name}
//         </h3>
//         <p className="text-gray-600 text-sm mt-1 line-clamp-2">
//           {template.description}
//         </p>
//         <p className="text-sm text-gray-700 mt-1">Software Version: 2.3.123</p>
//         <p className="text-sm text-gray-700">File Types Included:</p>
//         <div className="flex flex-wrap gap-1 mt-1">
//           {template.tags.map((tag, idx) => (
//             <span
//               key={idx}
//               className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded"
//             >
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//     <div className="flex flex-col justify-between items-end p-4 sm:p-6 bg-blue-50 border-t sm:border-t-0 sm:border-l border-blue-100 w-full sm:w-auto">
//       <div className="w-full flex justify-between items-start sm:block">
//         <span
//           className={`font-bold text-lg ${
//             template.isFree ? "text-green-600" : "text-blue-700"
//           }`}
//         >
//           {template.price} $
//         </span>
//         <span className="text-xs ml-10 text-gray-500">({template.sales}sales)</span>
//       </div>
//       <div className="w-full flex justify-between items-center sm:block mt-2 sm:mt-0">
//         <div className="flex items-center gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${
//                 i < template.rating ? "text-yellow-400" : "text-gray-300"
//               }`}
//               fill="currentColor"
//             />
//           ))}
//         </div>
//         <p className="text-xs text-gray-400 mt-1 hidden sm:block">
//           Last Updated: 21st June 2025
//         </p>
//       </div>
//       <div className="flex justify-between w-full sm:w-auto mt-3 sm:mt-0">
//         <ShoppingCart size={20} className="text-gray-600 mt-2 mr-2" />
//       <Link to={'/livepreview2'}>  <button className="bg-[#087096] text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
//           Live Preview
//         </button>   </Link> 
//       </div>
//       <p className="text-xs text-gray-400 mt-1 sm:hidden w-full text-right">
//         Last Updated: 21st June 2025
//       </p>
//     </div>
//   </div>
// );

// const ExploreProjects = () => {
 
   
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

//   const filteredTemplates = filterTemplates(templates, filters, search);
//   const sortedTemplates = [...filteredTemplates].sort((a, b) => {
//     if (sort === "price_low")
//       return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
//     if (sort === "price_high")
//       return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
//     if (sort === "sales") return b.sales - a.sales;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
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

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 px-4 sm:px-6 sm:mt-[40px] lg:px-8">
//         <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10">
//           Explore Projects
//         </h2>

//         {/* Mobile Filter Button */}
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
//               placeholder="Search PHP templates..."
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
//               <option value="relevance">Relevance</option>
//               <option value="price_low">Price: Low to High</option>
//               <option value="price_high">Price: High to Low</option>
//               <option value="sales">Best Sellers</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>

//         {/* Mobile Filter Sidebar */}
//         <FilterSidebar
//           filters={filters}
//           setFilters={setFilters}
//           open={mobileFiltersOpen}
//           setOpen={setMobileFiltersOpen}
//           mobile={true}
//         />

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           {/* Desktop Filter Sidebar */}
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
//                 {/* Pagination */}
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

// export default ExploreProjects;


import React, { useState, useEffect } from "react";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import {
  ShoppingCart,
  Star,
  Search,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import { FiHeart } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";

const API_BASE_URL = "http://localhost:3000";

const categories = [
  { name: "Finance", count: 5 },
  { name: "Game", count: 5 },
  { name: "Portfolio", count: 5 },
  { name: "JavaScript", count: 5 },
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
  { label: "Paid", value: "paid" },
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
      !filters.rating.includes(Math.floor(tpl.productRating || 0))
    )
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

const ExploreProjects = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Fetch products
  useEffect(() => {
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
          product_id: product.id,
          productName: product.productName || product.name,
          productDescription: product.productDescription || product.description,
          productPrice: parseFloat(product.productPrice || product.price),
          productImage: product.productImage || product.image,
          productCategory: product.productCategory || product.category,
          productRating: parseFloat(product.productRating || 0),
          updated_at: product.updated_at || new Date().toISOString(),
          topFeatures: product.topFeatures || "",
          requirements: product.requirements || "",
          platformScreenShots: product.platformScreenShots || ""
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

    fetchProducts();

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
      const product = products.find(p => p.id === productId);
      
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

  const addToCart = async (product) => {
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId') || 'guest';
      
      if (!token) {
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
        const existingItem = guestCart.find(item => item.product_id === product.id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          guestCart.push({
            product_id: product.id,
            product_name: product.productName,
            product_price: product.productPrice,
            product_image: product.productImage,
            quantity: 1
          });
        }
        
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        
        swal({
          title: "Added to Cart!",
          text: `${product.productName} has been added to your cart`,
          icon: "success",
          timer: 2000
        });
        return;
      }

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
            <Link to={`/livepreview2/${template.id}`}>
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

  const filteredTemplates = filterTemplates(products, filters, search);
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
            <p className="mt-4 text-gray-600">Loading projects...</p>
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
          Explore Projects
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
              placeholder="Search projects..."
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
                No projects found. Try different filters.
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

export default ExploreProjects;