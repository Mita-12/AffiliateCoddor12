// import React, { useState } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { Link } from "react-router-dom";

// const templates = [
//   {
//     id: 1,
//     name: "React E-commerce Template",
//     description: "Responsive ecommerce UI built with React and Tailwind CSS.",
//     price: "$39.99",
//     image: "https://images.pexels.com/photos/4386369/pexels-photo-4386369.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "E-commerce",
//     rating: 5,
//     isFree: false,
//   },
//   {
//     id: 2,
//     name: "React Portfolio Template",
//     description: "Personal portfolio with animations and project sections.",
//     price: "$29.99",
//     image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     rating: 4,
//     isFree: false,
//   },
//   {
//     id: 3,
//     name: "React Blog Template",
//     description: "A clean blog system using React and Markdown integration.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/374023/pexels-photo-374023.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     rating: 4,
//     isFree: true,
//   },
//   {
//     id: 4,
//     name: "React Admin Dashboard",
//     description: "Dashboard with charts, user roles, and dynamic routing.",
//     price: "$44.99",
//     image: "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     rating: 5,
//     isFree: false,
//   },
// ];

// const categories = ["E-commerce", "Portfolio", "Blog", "Admin Dashboard"];
// const ratings = [5, 4];
// const priceRange = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];

// function ThemeForestFilterSidebar({ filters, setFilters, onApply }) {
//   const [open, setOpen] = useState({ category: true, price: true, rating: true });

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

//     <aside className="hidden lg:block w-72 bg-white shadow rounded-xl p-6 sticky top-[100px] self-start">
//       <h3 className="text-lg font-semibold mb-4">Filters</h3>

//       {/* Category Filter */}
//       <div className="mb-5">
//         <button
//           className="flex items-center justify-between w-full font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, category: !o.category }))}
//         >
//           Category <span>{open.category ? "−" : "+"}</span>
//         </button>
//         {open.category &&
//           categories.map((cat) => (
//             <label key={cat} className="flex items-center gap-2 cursor-pointer mb-2">
//               <input
//                 type="checkbox"
//                 className="accent-[#0B5F75]"
//                 checked={filters.category.includes(cat)}
//                 onChange={() => handleCheckbox("category", cat)}
//               />
//               <span className="text-gray-700">{cat}</span>
//             </label>
//           ))}
//       </div>

//       {/* Price Filter */}
//       <div className="mb-5">
//         <button
//           className="flex items-center justify-between w-full font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, price: !o.price }))}
//         >
//           Price <span>{open.price ? "−" : "+"}</span>
//         </button>
//         {open.price &&
//           priceRange.map((p) => (
//             <label key={p.value} className="flex items-center gap-2 cursor-pointer mb-2">
//               <input
//                 type="checkbox"
//                 className="accent-[#0B5F75]"
//                 checked={filters.price.includes(p.value)}
//                 onChange={() => handleCheckbox("price", p.value)}
//               />
//               <span className="text-gray-700">{p.label}</span>
//             </label>
//           ))}
//       </div>

//       {/* Rating Filter */}
//       <div>
//         <button
//           className="flex items-center justify-between w-full font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, rating: !o.rating }))}
//         >
//           Rating <span>{open.rating ? "−" : "+"}</span>
//         </button>
//         {open.rating &&
//           ratings.map((r) => (
//             <label key={r} className="flex items-center gap-2 cursor-pointer mb-2">
//               <input
//                 type="checkbox"
//                 className="accent-[#0B5F75]"
//                 checked={filters.rating.includes(r)}
//                 onChange={() => handleCheckbox("rating", r)}
//               />
//               <span className="text-gray-700 flex items-center">
//                 {"★".repeat(r)} &nbsp; {r} stars & up
//               </span>
//             </label>
//           ))}
//       </div>

//       <button
//         className="mt-6 w-full bg-[#087096] text-white py-2 rounded hover:bg-blue-700 transition font-semibold"
//         onClick={onApply}
//       >
//         Apply Filters
//       </button>
//     </aside>
//   );
// }

// const TemplateCard = ({ template }) => (
//   <div className="flex bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-56">
//     <img src={template.image} alt={template.name} className="w-56 h-full object-cover" />
//     <div className="flex flex-col flex-1 p-6">
//       <h3 className="font-bold text-xl mb-2">{template.name}</h3>
//       <p className="text-gray-700 text-base mb-4 flex-grow">{template.description}</p>
//       <div className="flex justify-between items-end">
//         <span className="font-bold text-lg">{template.price}</span>
//         <button className="bg-[#0B5F75] rounded-2xl text-white font-bold py-2 px-4 cursor-pointer hover:bg-[#05445E] hover:shadow-md transition-colors duration-300">
//           View Details
//         </button>
//       </div>
//     </div>
//   </div>
// );

// function filterTemplates(templates, filters) {
//   return templates.filter((tpl) => {
//     if (filters.category.length && !filters.category.includes(tpl.category)) return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && tpl.isFree) return true;
//       if (filters.price.includes("paid") && !tpl.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(tpl.rating)) return false;
//     return true;
//   });
// }

// const ReactTemplates = () => {
//   const [filters, setFilters] = useState({ category: [], price: [], rating: [] });
//   const [applied, setApplied] = useState(false);

//   const handleApply = () => setApplied(true);

//   const filteredTemplates = applied
//     ? filterTemplates(templates, filters)
//     : templates;

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen mt-[80px] bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
//         <h1 className="text-3xl font-bold text-center mb-12 animate__animated animate__fadeInDown">
//           React Templates Marketplace
//         </h1>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           <ThemeForestFilterSidebar
//             filters={filters}
//             setFilters={setFilters}
//             onApply={handleApply}
//           />

//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {filteredTemplates.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold">
//                 No templates found. Try different filters.
//               </div>
//             ) : (
//               filteredTemplates.map((template) => (
//                 <TemplateCard key={template.id} template={template} />
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default ReactTemplates;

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
// } from "lucide-react";

// // --- Data ---
// const templates = [
//   {
//     id: 1,
//     name: "Ecommerce Django Template",
//     description:
//       "Responsive ecommerce template with cart and payment integration.",
//     price: "$34.99",
//     image:
//       "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 5,
//     sales: 95,
//     tags: ["django", "ecommerce", "responsive"],
//   },
//   {
//     id: 2,
//     name: "Portfolio Flask Template",
//     description: "Sleek portfolio template for showcasing projects.",
//     price: "$24.99",
//     image:
//       "https://images.pexels.com/photos/39284/macbook-apple-imac-computer-39284.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 4,
//     sales: 76,
//     tags: ["flask", "portfolio", "modern"],
//   },
//   {
//     id: 3,
//     name: "Blog Django Template",
//     description: "Minimal blog template with comments and tags.",
//     price: "$0.00",
//     image:
//       "https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: true,
//     rating: 4,
//     sales: 210,
//     tags: ["django", "blog", "free"],
//   },
//   {
//     id: 4,
//     name: "Admin Dashboard Flask Template",
//     description: "Admin panel with user management and charts.",
//     price: "$44.99",
//     image:
//       "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 62,
//     tags: ["flask", "admin", "dashboard"],
//   },
//   {
//     id: 5,
//     name: "Real Estate Django Template",
//     description: "Property listing template with map and search.",
//     price: "$39.99",
//     image:
//       "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Ecommerce",
//     isFree: false,
//     rating: 4,
//     sales: 83,
//     tags: ["django", "real estate", "map"],
//   },
//   {
//     id: 6,
//     name: "News Portal Flask Template",
//     description: "Dynamic news portal with categories and feeds.",
//     price: "$29.99",
//     image:
//       "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blog",
//     isFree: false,
//     rating: 5,
//     sales: 145,
//     tags: ["flask", "news", "dynamic"],
//   },
//   {
//     id: 7,
//     name: "Restaurant Django Template",
//     description: "Restaurant site with menu and booking system.",
//     price: "$26.99",
//     image:
//       "https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Portfolio",
//     isFree: false,
//     rating: 4,
//     sales: 58,
//     tags: ["django", "restaurant", "booking"],
//   },
//   {
//     id: 8,
//     name: "Learning Management Django Template",
//     description: "LMS with courses, quizzes, and progress tracking.",
//     price: "$54.99",
//     image:
//       "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Dashboard",
//     isFree: false,
//     rating: 5,
//     sales: 110,
//     tags: ["django", "lms", "education"],
//   },
// ];

// const categories = [
//   { name: "Ecommerce", count: 2 },
//   { name: "Portfolio", count: 2 },
//   { name: "Blog", count: 2 },
//   { name: "Admin Dashboard", count: 2 },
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
//   { name: "Python", count: 10 },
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

// function FilterSidebar({ filters, setFilters, open, setOpen }) {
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
//     <aside className="hidden lg:block w-64 bg-white shadow-lg rounded-lg p-6 sticky top-24 border border-gray-100 animate__animated animate__fadeInLeft">
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-xl font-semibold text-gray-800">Filters</h3>
//         <button className="lg:hidden" onClick={() => setOpen(!open)}>
//           {open ? (
//             <ChevronUp className="w-5 h-5" />
//           ) : (
//             <ChevronDown className="w-5 h-5" />
//           )}
//         </button>
//       </div>
//       {/* Category */}
//       <div className="mb-6">
//         <h4 className="text-lg font-medium text-gray-700 mb-3">Category</h4>
//         <div className="space-y-2">
//           {categories.map((cat) => (
//             <label
//               key={cat.name}
//               className="flex items-center justify-between cursor-pointer"
//             >
//               <div className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={filters.category.includes(cat.name)}
//                   onChange={() => handleCheckbox("category", cat.name)}
//                   className="accent-blue-600 rounded"
//                 />
//                 <span className="text-gray-600">{cat.name}</span>
//               </div>
//               <span className="text-xs text-gray-400">{cat.count}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//       {/* Price */}
//       <div className="mb-6 border-t pt-4 border-gray-100">
//         <h4 className="text-lg font-medium text-gray-700 mb-3">Price</h4>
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
//                 className="accent-blue-600 rounded"
//               />
//               <span className="text-gray-600">{p.label}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//       {/* Rating */}
//       <div className="border-t pt-4 border-gray-100">
//         <h4 className="text-lg font-medium text-gray-700 mb-3">Rating</h4>
//         <div className="space-y-2">
//           {ratingOptions.map((r) => (
//             <label key={r} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.rating.includes(r)}
//                 onChange={() => handleCheckbox("rating", r)}
//                 className="accent-blue-600 rounded"
//               />
//               <span className="flex items-center text-gray-600">
//                 {Array.from({ length: r }).map((_, i) => (
//                   <Star
//                     key={i}
//                     className="w-4 h-4 text-yellow-400 fill-yellow-400"
//                   />
//                 ))}
//                 <span className="ml-1">{r} & up</span>
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </aside>
//   );
// }

// // const TemplateCard = ({ template }) => (
// //   <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 flex flex-col md:flex-row overflow-hidden">
// //     {/* Image */}
// //     <div className="md:w-56 w-full h-48 md:h-auto flex-shrink-0 relative">
// //       <img
// //         src={template.image}
// //         alt={template.name}
// //         className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
// //       />
// //       <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded-full">
// //         {template.category}
// //       </span>
// //     </div>
// //     {/* Content */}
// //     <div className="flex-1 p-5 flex flex-col justify-between">
// //       <div>
// //         <h3 className="font-semibold text-lg text-gray-800 truncate">{template.name}</h3>
// //         <p className="text-gray-500 text-sm mt-1 line-clamp-2">{template.description}</p>
// //         <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
// //           <span className="flex items-center">
// //             {Array.from({ length: 5 }).map((_, i) => (
// //               <Star
// //                 key={i}
// //                 className={`w-4 h-4 ${i < template.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
// //               />
// //             ))}
// //           </span>
// //           <span>({template.sales} sales)</span>
// //         </div>
// //         <div className="flex flex-wrap gap-1 mt-2">
// //           {template.tags.map((tag, idx) => (
// //             <span key={idx} className="bg-gray-100 text-xs text-gray-600 px-2 py-0.5 rounded">
// //               {tag}
// //             </span>
// //           ))}
// //         </div>
// //       </div>
// //       <div className="flex items-center justify-between mt-4">
// //         <span className={`font-semibold text-lg ${template.isFree ? "text-green-600" : "text-blue-600"}`}>
// //           {template.price}
// //         </span>
// //         <button className="bg-[#087096] text-white rounded-md px-4 py-1.5 text-sm font-medium hover:bg-blue-700 transition flex items-center gap-1">
// //           <ShoppingCart size={16} />
// //           Live Preview
// //         </button>
// //       </div>
// //     </div>
// //   </div>
// // );

// const TemplateCard = ({ template }) => (
//   <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-[200px] flex flex-col md:flex-row">
//     {/* Image */}
//     <div className=" h-32 md:h-auto flex-shrink-0 relative">
//       <img
//         src={template.image}
//         alt={template.name}
//         className=" h-full object-cover transition-transform duration-300 group-hover:scale-105"
//       />
//       {/* Category badge */}
//       <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//         {template.category}
//       </span>
//     </div>
//     {/* Card Content */}
//     <div className="flex-1 p-6 flex flex-col justify-between">
//       <div>
//         <h3 className="font-bold text-xl text-blue-900 truncate">
//           {template.name}
//         </h3>
//         <p className="text-gray-600 text-sm mt-1">{template.description}</p>
//         {/* <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//           <span className="flex mt-7 gap-1">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <Star
//                 key={i}
//                 className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
//                 fill="currentColor"
//               />
//             ))}
//           </span>
//         </div> */}
//         <p className="text-sm text-gray-700">Software Version : 2.3.123</p>
//         <p className="text-sm text-gray-700">File Types Included :</p>
//         <div className="flex flex-wrap gap-1 ">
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
//     <div className="flex flex-col   justify-between items-end p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
//       <span
//         className={`font-bold mr-13 text-lg ${
//           template.isFree ? "text-green-600" : "text-blue-700"
//         }`}
//       >
//         {template.price}
//       </span>
//       <span className="text-xs  mr-13  text-gray-500 mt-1">
//         ({template.sales} sales)
//       </span>
//       <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//         <span className="flex mt-1  mr-6  gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${
//                 i < template.rating ? "text-yellow-400" : "text-gray-300"
//               }`}
//               fill="currentColor"
//             />
//           ))}
//         </span>
//       </div>
//       <p className="text-xs text-gray-400 mt-1">Last Updated: 21st June 2025</p>
//       <div className="flex  ">
//         <ShoppingCart size={25} className="mt-5 mr-3 " />
//         <button className="mt-3  bg-[#087096] cursor-pointer text-white rounded-full px-4 py-2 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition flex items-center gap-1 shadow shadow-blue-400">
//           Live Preview
//         </button>
//       </div>
//     </div>
//   </div>
// );

// const ReactTemplates = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [open, setOpen] = useState(false);

//   const filteredTemplates = filterTemplates(templates, filters, search);
//   const sortedTemplates = [...filteredTemplates].sort((a, b) => {
//     if (sort === "price_low") {
//       const priceA = a.isFree ? 0 : parseFloat(a.price.slice(1));
//       const priceB = b.isFree ? 0 : parseFloat(b.price.slice(1));
//       return priceA - priceB;
//     }
//     if (sort === "price_high") {
//       const priceA = a.isFree ? 0 : parseFloat(a.price.slice(1));
//       const priceB = b.isFree ? 0 : parseFloat(b.price.slice(1));
//       return priceB - priceA;
//     }
//     if (sort === "sales") return b.sales - a.sales;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
//   });

//   const perPage = 4;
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
//       <div className="min-h-screen mt-[85px] bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//         <h3 className="text-3xl font-semibold text-center mb-10">
//           Popular React Templates{" "}
//         </h3>
//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-md shadow-sm px-3 py-2 border border-gray-200">
//             <Search className="text-gray-400 mr-2 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search Python templates..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full outline-none bg-transparent text-gray-600 placeholder-gray-400"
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
//               className="rounded-md border border-gray-200 px-3 py-1.5 text-gray-600 bg-white focus:ring-2 focus:ring-blue-600"
//             >
//               <option value="relevance">Relevance</option>
//               <option value="price_low">Price: Low to High</option>
//               <option value="price_high">Price: High to Low</option>
//               <option value="sales">Best Sellers</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
//           <FilterSidebar
//             filters={filters}
//             setFilters={setFilters}
//             open={open}
//             setOpen={setOpen}
//           />
//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {paginatedTemplates.length === 0 ? (
//               <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500 font-medium animate__animated animate__fadeIn">
//                 No templates found. Try adjusting your filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-6">
//                   {paginatedTemplates.map((template) => (
//                     <TemplateCard key={template.id} template={template} />
//                   ))}
//                 </div>
//                 {totalPages > 1 && (
//                   <div className="flex justify-center mt-6 gap-2">
//                     {Array.from({ length: totalPages }).map((_, idx) => (
//                       <button
//                         key={idx}
//                         onClick={() => setPage(idx + 1)}
//                         className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition ${
//                           page === idx + 1
//                             ? "bg-blue-600 text-white"
//                             : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-100"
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

// export default ReactTemplates;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, X } from "lucide-react";

const reactTemplates = [
  {
    id: 1,
    name: "React Admin Dashboard",
    description: "A complete admin dashboard with Material-UI, Redux, and Chart.js integration.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dashboard",
    isFree: false,
    rating: 5,
    sales: 320,
    tags: ["React", "Material-UI", "Redux"],
  },
  {
    id: 2,
    name: "E-commerce React Template",
    description: "Modern e-commerce template with cart, checkout, and Stripe integration.",
    price: "$39.99",
    image: "https://images.pexels.com/photos/943096/pexels-photo-943096.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "E-commerce",
    isFree: false,
    rating: 4,
    sales: 245,
    tags: ["React", "Next.js", "TailwindCSS"],
  },
  {
    id: 3,
    name: "Portfolio React Template",
    description: "Minimal portfolio template for developers and designers.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Portfolio",
    isFree: true,
    rating: 4,
    sales: 512,
    tags: ["React", "Framer Motion", "Dark Mode"],
  },
  {
    id: 4,
    name: "React Landing Page",
    description: "High-converting landing page template with animations.",
    price: "$24.99",
    image: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Landing Page",
    isFree: false,
    rating: 5,
    sales: 189,
    tags: ["React", "GSAP", "Responsive"],
  },
  {
    id: 5,
    name: "React Blog Template",
    description: "Markdown-powered blog with Next.js and TailwindCSS.",
    price: "$29.99",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Blog",
    isFree: false,
    rating: 4,
    sales: 156,
    tags: ["Next.js", "MDX", "SEO"],
  },
  {
    id: 6,
    name: "React SaaS Template",
    description: "Complete SaaS starter kit with authentication and billing.",
    price: "$59.99",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "SaaS",
    isFree: false,
    rating: 5,
    sales: 98,
    tags: ["React", "Firebase", "Stripe"],
  },
  {
    id: 7,
    name: "React Chat App",
    description: "Real-time chat application with Socket.io and React.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    category: "Chat",
    isFree: true,
    rating: 4,
    sales: 421,
    tags: ["Socket.io", "Node.js", "Tailwind"],
  },
  {
    id: 8,
    name: "React Job Board",
    description: "Job listing template with filters and search functionality.",
    price: "$34.99",
    image: "https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=600",
    category: "Job Board",
    isFree: false,
    rating: 4,
    sales: 132,
    tags: ["React", "Context API", "Firebase"],
  },
];

const categories = [
  { name: "Dashboard", count: 1 },
  { name: "E-commerce", count: 1 },
  { name: "Portfolio", count: 1 },
  { name: "Landing Page", count: 1 },
  { name: "Blog", count: 1 },
  { name: "SaaS", count: 1 },
  { name: "Chat", count: 1 },
  { name: "Job Board", count: 1 },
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
      if (filters.price.includes("free") && tpl.isFree) return true;
      if (filters.price.includes("paid") && !tpl.isFree) return true;
      return false;
    }
    if (filters.rating.length && !filters.rating.includes(tpl.rating)) return false;
    if (search && !tpl.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

const FilterSidebar = ({ filters, setFilters, isMobile = false, onClose }) => {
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
    <aside className={`${isMobile ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:hidden' : 'hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit lg:sticky lg:top-[100px] border border-gray-200'}`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Filters</h3>
          <button onClick={onClose} className="p-1">
            <X size={24} />
          </button>
        </div>
      )}
      
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
        <div className={`${isMobile ? 'grid grid-cols-2 gap-2' : 'space-y-2'}`}>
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
      
      {isMobile && (
        <button 
          onClick={onClose}
          className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium"
        >
          Apply Filters
        </button>
      )}
    </aside>
  );
};

const TemplateCard = ({ template }) => {
  const navigate = useNavigate();

  const handleDetails = () => {
    navigate(`/livepreview`);
  };

  return (
    <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto sm:h-[200px] flex flex-col sm:flex-row">
      <div className="w-full sm:w-1/3 h-48 sm:h-full flex-shrink-0 relative">
        <img
          src={template.image}
          alt={template.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
          {template.category}
        </span>
      </div>
      
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">{template.name}</h3>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{template.description}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            {template.tags.map((tag, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="w-full sm:w-1/4 flex flex-row sm:flex-col justify-between items-start sm:items-end p-4 bg-blue-50 border-t border-blue-100 sm:border-t-0 sm:border-l">
        <div className="flex flex-col sm:items-end">
          <span className={`font-bold text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>
            {template.price}
          </span>
          <span className="text-xs text-gray-500">({template.sales} sales)</span>
        </div>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
              fill="currentColor"
            />
          ))}
        </div>
        
        <div className="flex items-center mt-2 sm:mt-0">
          <ShoppingCart size={18} className="mr-2" />
          <button 
            onClick={handleDetails}
            className="bg-[#087096] cursor-pointer text-white rounded-full px-4 py-1 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition shadow shadow-blue-400"
          >
            Live Preview
          </button>
        </div>
      </div>
    </div>
  );
};

const ReactTemplates = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const filteredTemplates = filterTemplates(reactTemplates, filters, search);
  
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
      <div className="min-h-screen mt-[70px] sm:[80px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10">Premium React Templates</h2>
        
        <button 
          className="lg:hidden mb-4 flex items-center justify-between w-full bg-white px-4 py-3 rounded-lg shadow border border-gray-200"
          onClick={() => setSidebarOpen(true)}
        >
          <span>Filters</span>
          <ChevronDown />
        </button>
        
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-white p-6 overflow-y-auto">
            <FilterSidebar 
              filters={filters} 
              setFilters={setFilters} 
              isMobile={true}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        )}
        
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search React templates..."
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
              <option value="sales">Best Sellers</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <FilterSidebar 
            filters={filters} 
            setFilters={setFilters} 
            isMobile={false}
          />
          
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {paginatedTemplates.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No templates found. Try different filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:gap-7">
                  {paginatedTemplates.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
                </div>
                
                {totalPages > 1 && (
                  <div className="flex justify-center mt-8 gap-2">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                    >
                      &lt;
                    </button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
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
                    })}
                    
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

export default ReactTemplates;