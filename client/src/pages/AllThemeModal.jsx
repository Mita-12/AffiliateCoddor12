// import React, { useState, useEffect } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, X } from "lucide-react";
// import { useNavigate } from "react-router-dom";

                  
// const templates = [
//   {
//     id: 1,
//     name: "Ecommerce PHP Template",
//     description: "A fully responsive ecommerce template with cart and checkout.",
//     price: "$29.99",
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 5,
//     sales: 112,
//     tags: ["cart", "checkout", "responsive"],
//   },
//   {
//     id: 2,
//     name: "Portfolio PHP Template",
//     description: "Modern portfolio template with project showcase.",
//     price: "$19.99",
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 4,
//     sales: 88,
//     tags: ["portfolio", "modern"],
//   },
//   {
//     id: 3,
//     name: "Blog PHP Template",
//     description: "Clean blog template with comment system and categories.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: true,
//     rating: 4,
//     sales: 230,
//     tags: ["blog", "comments", "free"],
//   },
//   {
//     id: 4,
//     name: "Admin Dashboard PHP Template",
//     description: "Admin panel with user management and analytics.",
//     price: "$39.99",
//     image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 56,
//     tags: ["admin", "dashboard", "analytics"],
//   },
//   {
//     id: 5,
//     name: "Real Estate PHP Template",
//     description: "Property listing template with map integration and agent profiles.",
//     price: "$34.99",
//     image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 4,
//     sales: 77,
//     tags: ["real estate", "property", "map"],
//   },
//   {
//     id: 6,
//     name: "News Portal PHP Template",
//     description: "Dynamic news portal with categories and breaking news ticker.",
//     price: "$24.99",
//     image: "https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: false,
//     rating: 5,
//     sales: 134,
//     tags: ["news", "portal", "dynamic"],
//   },
//   {
//     id: 7,
//     name: "Restaurant PHP Template",
//     description: "Restaurant site with menu management and online reservation.",
//     price: "$21.99",
//     image: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 4,
//     sales: 65,
//     tags: ["restaurant", "menu", "reservation"],
//   },
//   {
//     id: 8,
//     name: "Learning Management PHP Template",
//     description: "LMS with courses, quizzes, and student dashboard.",
//     price: "$49.99",
//     image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 98,
//     tags: ["lms", "courses", "students"],
//   },
//   {
//     id: 9,
//     name: "Event Booking PHP Template",
//     description: "Event booking platform with calendar and payment integration.",
//     price: "$27.99",
//     image: "https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 4,
//     sales: 49,
//     tags: ["event", "booking", "calendar"],
//   },
//   {
//     id: 10,
//     name: "Minimal Blog PHP Template",
//     description: "A minimal and clean blog template for writers.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: true,
//     rating: 4,
//     sales: 180,
//     tags: ["minimal", "blog", "free"],
//   },
//   {
//     id: 11,
//     name: "Corporate Portfolio PHP Template",
//     description: "Corporate style portfolio for agencies and businesses.",
//     price: "$25.99",
//     image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 5,
//     sales: 72,
//     tags: ["corporate", "portfolio", "agency"],
//   },
//   {
//     id: 12,
//     name: "Analytics Dashboard PHP Template",
//     description: "Advanced analytics dashboard with charts and reports.",
//     price: "$44.99",
//     image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 120,
//     tags: ["analytics", "dashboard", "charts"],
//   },
//   {
//     id: 13,
//     name: "Ecommerce PHP Template",
//     description: "A fully responsive ecommerce template with cart and checkout.",
//     price: "$29.99",
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 5,
//     sales: 112,
//     tags: ["cart", "checkout", "responsive"],
//   },
//   {
//     id: 14,
//     name: "Portfolio PHP Template",
//     description: "Modern portfolio template with project showcase.",
//     price: "$19.99",
//     image: "https://images.pexels.com/photos/32452261/pexels-photo-32452261/free-photo-of-scenic-view-of-guatape-antioquia-colombia.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 4,
//     sales: 88,
//     tags: ["portfolio", "modern"],
//   },
//   {
//     id: 15,
//     name: "Blog PHP Template",
//     description: "Clean blog template with comment system and categories.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: true,
//     rating: 4,
//     sales: 230,
//     tags: ["blog", "comments", "free"],
//   },
//   {
//     id: 16,
//     name: "Admin Dashboard PHP Template",
//     description: "Admin panel with user management and analytics.",
//     price: "$39.99",
//     image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 56,
//     tags: ["admin", "dashboard", "analytics"],
//   },
//   {
//     id: 17,
//     name: "Real Estate PHP Template",
//     description: "Property listing template with map integration and agent profiles.",
//     price: "$34.99",
//     image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 4,
//     sales: 77,
//     tags: ["real estate", "property", "map"],
//   },
// ];

// const categories = [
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
//     if (filters.category.length && !filters.category.includes(tpl.category)) return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && tpl.isFree) return true;
//       if (filters.price.includes("paid") && !tpl.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(tpl.rating)) return false;
//     if (search && !tpl.name.toLowerCase().includes(search.toLowerCase())) return false;
//     return true;
//   });
// }

// function FilterSidebar({ filters, setFilters, open, setOpen, mobile }) {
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
//     <aside 
//       className={`${mobile ? 
//         `fixed inset-0 z-50 bg-white p-6 overflow-y-auto transform ${open ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out` : 
//         'hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft'}`}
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

//     const TemplateCard = ({ template }) => {
//    const navigate = useNavigate();
//    return (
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
//         <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">{template.name}</h3>
//         <p className="text-gray-600 text-sm mt-1 line-clamp-2">{template.description}</p>
//         <p className="text-sm text-gray-700 mt-1">Software Version: 2.3.123</p>
//         <p className="text-sm text-gray-700">File Types Included:</p>
//         <div className="flex flex-wrap gap-1 mt-1">
//           {template.tags.map((tag, idx) => (
//             <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//     <div className="flex flex-col justify-between items-end p-4 sm:p-6 bg-blue-50 border-t sm:border-t-0 sm:border-l border-blue-100 w-full sm:w-auto">
//       <div className="w-full flex justify-between items-start sm:block">
//         <span className={`font-bold text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>
//           {template.price}
//         </span>
//         <span className="text-xs text-gray-500">({template.sales} sales)</span>
//       </div>
//       <div className="w-full flex justify-between items-center sm:block mt-2 sm:mt-0">
//         <div className="flex items-center gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
//               fill="currentColor"
//             />
//           ))}
//         </div>
//         <p className="text-xs text-gray-400 mt-1 hidden sm:block">Last Updated: 21st June 2025</p>
//       </div>
//       <div className="flex justify-between w-full sm:w-auto mt-3 sm:mt-0">
//         <ShoppingCart size={20} className="text-gray-600 mt-2 mr-2" />
//         <button  onClick={()=>navigate('/livepreview2')} className="bg-[#087096] text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
//           Live Preview
//         </button>
//       </div>
//       <p className="text-xs text-gray-400 mt-1 sm:hidden w-full text-right">Last Updated: 21st June 2025</p>
//     </div>
//   </div>
//    )
// };

// const AllthemeModel = () => {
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
//     if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
//     if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
//     if (sort === "sales") return b.sales - a.sales;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
//   });
  
//   const perPage = 6;
//   const totalPages = Math.ceil(sortedTemplates.length / perPage);
//   const paginatedTemplates = sortedTemplates.slice((page - 1) * perPage, page * perPage);
  
//   useEffect(() => {
//     setPage(1);
//   }, [filters, search, sort]);

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 sm:mt-[80px] px-4 sm:px-6 lg:px-8">
//         <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10">All Theme Templates</h2>
        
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
//                     {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
//                       let pageNum;
//                       if (totalPages <= 5) {
//                         pageNum = idx + 1;
//                       } else if (page <= 3) {
//                         pageNum = idx + 1;
//                       } else if (page >= totalPages - 2) {
//                         pageNum = totalPages - 4 + idx;
//                       } else {
//                         pageNum = page - 2 + idx;
//                       }
                      
//                       return (
//                         <button
//                           key={idx}
//                           onClick={() => setPage(pageNum)}
//                           className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
//                             page === pageNum
//                               ? "bg-[#086097] text-white"
//                               : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
//                           }`}
//                         >
//                           {pageNum}
//                         </button>
//                       );
//                     })}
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

// export default AllthemeModel;


import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import { ShoppingCart, Star, Search, ChevronDown, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";


const categories = [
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
    if (filters.category.length && !filters.category.includes(tpl.category)) return false;
    if (filters.price.length) {
      const isFree = tpl.price === "$0.00";
      if (filters.price.includes("free") && isFree) return true;
      if (filters.price.includes("paid") && !isFree) return true;
      return false;
    }
    if (filters.rating.length && !filters.rating.includes(tpl.rating)) return false;
    if (search && !tpl.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

function FilterSidebar({ filters, setFilters, open, setOpen, mobile }) {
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
    <aside 
      className={`${mobile ? 
        `fixed inset-0 z-50 bg-white p-6 overflow-y-auto transform ${open ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out` : 
        'hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft'}`}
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

const TemplateCard = ({ template }) => {
  const navigate = useNavigate();
  console.log("Template data:", template);

  return (
    <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 flex flex-col sm:flex-row h-auto sm:h-[200px]">
      <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 relative">
        <img  src={`http://localhost:3000/uploads/${template.image}`} alt={template.name} className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
          {template.category}
        </span>
        
      </div>
   

      <div className="flex-1 p-4 sm:p-6 flex flex-col gap-2 justify-between">
        <div>
          <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">{template.name}</h3>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{template.description}</p>
          <p className="text-sm text-gray-700 mt-1">Software Version: 2.3.123</p>
          <p className="text-sm text-gray-700">File Types Included:</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {template.tags.map((tag, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end p-4 sm:p-6 bg-blue-50 border-t sm:border-t-0 sm:border-l border-blue-100 w-full sm:w-auto">
        <div className="w-full flex justify-between items-start sm:block">
          <span className={`font-bold text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>{template.price}</span>
          <span className="text-xs text-gray-500">({template.sales} sales)</span>
        </div>
        <div className="w-full flex justify-between items-center sm:block mt-2 sm:mt-0">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" />
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1 hidden sm:block">Last Updated: 21st June 2025</p>
        </div>
        <div className="flex justify-between w-full sm:w-auto mt-3 sm:mt-0">
          <ShoppingCart size={20} className="text-gray-600 mt-2 mr-2" />
          <button onClick={() => navigate(`/livepreview2/${template.id}`)} className="bg-[#087096] text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-700 transition flex items-center gap-1 shadow shadow-blue-400">
            Live Preview
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1 sm:hidden w-full text-right">Last Updated: 21st June 2025</p>
      </div>
    </div>
  );
};

const AllthemeModel = () => {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ category: [], price: [], rating: [] });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/product/getAll");
        console.log(res);
        
        if (res.data.success) setProducts(res.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const mappedTemplates = products.map((prod) => ({
    id: prod.id,
    name: prod.productName,
    description: prod.productDescription,
    // price: prod.productPrice === 0 ? "$0.00" : `$${prod.productPrice.toFixed(2)}`,
    price: Number(prod.productPrice) === 0 ? "$0.00" : `$${Number(prod.productPrice).toFixed(2)}`,
    image: prod.productImage,
    category: prod.productCategory,
    isFree: prod.productPrice === 0,
    rating: prod.productRating || 4,
    sales: Math.floor(Math.random() * 100 + 20), // Fake sales
    tags: prod.topFeatures ? prod.topFeatures.split(",") : [],
  }));

  
  
  const filteredTemplates = filterTemplates(mappedTemplates, filters, search);
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
    if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
    if (sort === "sales") return b.sales - a.sales;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const perPage = 6;
  const totalPages = Math.ceil(sortedTemplates.length / perPage);
  const paginatedTemplates = sortedTemplates.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[160px] bg-[#f5f7fa] py-6 sm:py-10 sm:mt-[80px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10">All Theme Templates</h2>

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
              placeholder="Search PHP templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none bg-transparent text-gray-700"
            />
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-gray-600 text-sm font-medium">Sort by:</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded border border-gray-300 px-2 py-1 text-gray-700 bg-white text-sm sm:text-base"
            >
              <option value="relevance">Relevance</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="sales">Best Sellers</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <FilterSidebar filters={filters} setFilters={setFilters} open={mobileFiltersOpen} setOpen={setMobileFiltersOpen} mobile={true} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <FilterSidebar filters={filters} setFilters={setFilters} open={mobileFiltersOpen} setOpen={setMobileFiltersOpen} mobile={false} />
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {loading ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-medium animate__animated animate__fadeIn">
                Loading templates...
              </div>
            ) : paginatedTemplates.length === 0 ? (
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
                    <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50">&lt;</button>
                    {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
                      let pageNum = totalPages <= 5 ? idx + 1 : (page <= 3 ? idx + 1 : (page >= totalPages - 2 ? totalPages - 4 + idx : page - 2 + idx));
                      return (
                        <button key={idx} onClick={() => setPage(pageNum)} className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${page === pageNum ? "bg-[#086097] text-white" : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"}`}>{pageNum}</button>
                      );
                    })}
                    <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50">&gt;</button>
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

export default AllthemeModel;
