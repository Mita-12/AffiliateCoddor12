// import React, { useState } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { Link } from "react-router-dom";

// const templates = [
//   {
//     id: 1,
//     name: "Express API Boilerplate",
//     description: "REST API with user auth, JWT, and MongoDB integration.",
//     price: "$24.99",
//     image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "APIs",
//     isFree: false,
//     rating: 5,
//   },
//   {
//     id: 2,
//     name: "Express + EJS Template",
//     description: "Server-rendered website using Express and EJS templating.",
//     price: "$19.99",
//     image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "EJS Websites",
//     isFree: false,
//     rating: 4,
//   },
//   {
//     id: 3,
//     name: "Express Blogging Engine",
//     description: "Blog system with admin panel and category tagging.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/261706/pexels-photo-261706.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Blogs",
//     isFree: true,
//     rating: 4,
//   },
//   {
//     id: 4,
//     name: "Express Admin Panel",
//     description: "Dashboard with Node backend and MongoDB analytics.",
//     price: "$34.99",
//     image: "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=600",
//     category: "Admin Panels",
//     isFree: false,
//     rating: 5,
//   },
// ];

// const categories = ["APIs", "Admin Panels", "Blogs", "EJS Websites"];
// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];
// const ratingOptions = [5, 4];

// function FilterSidebar({ filters, setFilters, onApply }) {
//   const [open, setOpen] = useState({
//     category: true,
//     price: true,
//     rating: true,
//   });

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
//     <aside className="hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px]">
//       <h3 className="text-lg font-semibold mb-4">Filters</h3>

//       {/* Category */}
//       <div className="mb-5">
//         <button
//           className="flex items-center w-full justify-between font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, category: !o.category }))}
//         >
//           Category
//           <span>{open.category ? "−" : "+"}</span>
//         </button>
//         {open.category && (
//           <div className="pl-1 space-y-2">
//             {categories.map((cat) => (
//               <label key={cat} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={filters.category.includes(cat)}
//                   onChange={() => handleCheckbox("category", cat)}
//                   className="accent-[#444444]"
//                 />
//                 <span className="text-gray-700">{cat}</span>
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Price */}
//       <div className="mb-5">
//         <button
//           className="flex items-center w-full justify-between font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, price: !o.price }))}
//         >
//           Price
//           <span>{open.price ? "−" : "+"}</span>
//         </button>
//         {open.price && (
//           <div className="pl-1 space-y-2">
//             {priceOptions.map((p) => (
//               <label key={p.value} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={filters.price.includes(p.value)}
//                   onChange={() => handleCheckbox("price", p.value)}
//                   className="accent-[#444444]"
//                 />
//                 <span className="text-gray-700">{p.label}</span>
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Rating */}
//       <div>
//         <button
//           className="flex items-center w-full justify-between font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, rating: !o.rating }))}
//         >
//           Rating
//           <span>{open.rating ? "−" : "+"}</span>
//         </button>
//         {open.rating && (
//           <div className="pl-1 space-y-2">
//             {ratingOptions.map((r) => (
//               <label key={r} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={filters.rating.includes(r)}
//                   onChange={() => handleCheckbox("rating", r)}
//                   className="accent-[#444444]"
//                 />
//                 <span className="text-gray-700 flex items-center">
//                   {Array.from({ length: r }).map((_, i) => (
//                     <svg key={i} className="w-4 h-4 text-yellow-400 inline" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.386-2.46a1 1 0 00-1.176 0l-3.386 2.46c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
//                     </svg>
//                   ))}
//                   &nbsp;{r} stars & up
//                 </span>
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       <button
//         className="mt-6 w-full bg-[#444444] text-white py-2 rounded hover:bg-black transition font-semibold"
//         onClick={onApply}
//       >
//         Apply Filters
//       </button>
//     </aside>
//   );
// }

// function filterTemplates(templates, filters) {
//   return templates.filter((tpl) => {
//     // Category
//     if (filters.category.length && !filters.category.includes(tpl.category)) return false;
//     // Price
//     if (filters.price.length) {
//       if (filters.price.includes("free") && tpl.isFree) return true;
//       if (filters.price.includes("paid") && !tpl.isFree) return true;
//       return false;
//     }
//     // Rating
//     if (filters.rating.length && !filters.rating.includes(tpl.rating)) return false;
//     return true;
//   });
// }

// // const TemplateCard = ({ template }) => (
// //   <div className="flex bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-56">
// //     <img src={template.image} alt={template.name} className="w-56 h-full object-cover" />
// //     <div className="flex flex-col flex-1 p-6">
// //       <h3 className="font-bold text-xl mb-2">{template.name}</h3>
// //       <p className="text-gray-700 text-base mb-4 flex-grow">{template.description}</p>
// //       <div className="flex justify-between items-end">
// //         <span className="font-bold text-lg">{template.price}</span>
// //         <button className="bg-[#444444] rounded-2xl text-white font-bold py-2 px-4 hover:bg-black transition">
// //           View Details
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
//     <div className="flex-1 p-6 flex flex-col gap-2 justify-between">
//       <div>
//         <h3 className="font-bold text-xl text-blue-900 truncate">{template.name}</h3>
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
//           <p className="text-sm text-gray-700">Software Version : 2.3.123</p>
//           <p className="text-sm text-gray-700">File Types  Included :</p>
//         <div className="flex flex-wrap gap-1 ">
        
//           {template.tags.map((tag, idx) => (
//             <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//     <div className="flex flex-col   justify-between items-end p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
//       <span className={`font-bold mr-13 text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>
//         {template.price}
//       </span>
//       <span className="text-xs  mr-13  text-gray-500 mt-1">({template.sales} sales)</span>
//         <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//           <span className="flex mt-1  mr-6  gap-1">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <Star
//                 key={i}
//                 className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
//                 fill="currentColor"
//               />
//             ))}
//           </span>
//         </div>
//       <p className="text-xs text-gray-400 mt-1">Last Updated: 21st June 2025</p>
//  <div className="flex  ">
//  <ShoppingCart size={25} className="mt-5 mr-3 " /> 
//   <button className="mt-3  bg-[#087096] cursor-pointer text-white rounded-full px-4 py-2 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition flex items-center gap-1 shadow shadow-blue-400">  
       
//         Live Preview
//       </button>
//  </div>
     
//     </div>
//   </div>
// )

// const ExpressTemplates = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [applied, setApplied] = useState(false);

//   const handleApply = () => setApplied(true);

//   const filteredTemplates = applied ? filterTemplates(templates, filters) : templates;

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[80px] bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
//         <h1 className="text-3xl font-bold text-center mb-12 animate__animated animate__fadeIn animate__delay-1s">
//           Express Templates Marketplace
//         </h1>
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           <FilterSidebar filters={filters} setFilters={setFilters} onApply={handleApply} />

//           {/* Main Content */}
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

// export default ExpressTemplates;

import React, { useState, useEffect } from "react";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp } from "lucide-react";

// --- Express Template Data ---
const templates = [
  {
    id: 1,
    name: "Express API Boilerplate",
    description: "REST API with user auth, JWT, and MongoDB integration.",
    price: "$24.99",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "APIs",
    isFree: false,
    rating: 5,
    sales: 120,
    tags: ["JWT", "MongoDB", "Auth"],
  },
  {
    id: 2,
    name: "Express + EJS Template",
    description: "Server-rendered website using Express and EJS templating.",
    price: "$19.99",
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "EJS Websites",
    isFree: false,
    rating: 4,
    sales: 90,
    tags: ["EJS", "SSR", "Bootstrap"],
  },
  {
    id: 3,
    name: "Express Blogging Engine",
    description: "Blog system with admin panel and category tagging.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/261706/pexels-photo-261706.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Blogs",
    isFree: true,
    rating: 4,
    sales: 150,
    tags: ["Blog", "Admin", "Tags"],
  },
  {
    id: 4,
    name: "Express Admin Panel",
    description: "Dashboard with Node backend and MongoDB analytics.",
    price: "$34.99",
    image: "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Admin Panels",
    isFree: false,
    rating: 5,
    sales: 60,
    tags: ["Dashboard", "MongoDB", "Analytics"],
  },
  {
    id: 5,
    name: "Express Blog Minimal",
    description: "Minimal blog with Markdown support and comments.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    category: "Blogs",
    isFree: true,
    rating: 4,
    sales: 180,
    tags: ["Blog", "Markdown", "Free"],
  },
  {
    id: 6,
    name: "Express Portfolio Starter",
    description: "Portfolio starter with project showcase and contact form.",
    price: "$14.99",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "EJS Websites",
    isFree: false,
    rating: 5,
    sales: 72,
    tags: ["Portfolio", "Contact", "EJS"],
  },
];

// --- Filter Options ---
const categories = [
  { name: "APIs", count: 1 },
  { name: "EJS Websites", count: 2 },
  { name: "Blogs", count: 2 },
  { name: "Admin Panels", count: 1 },
   { name: "JavaScript", count: 5},
  { name: "Html5", count: 4},
  { name: "CSS", count: 1 },
  { name: "WordPress", count: 2 },
   { name: "Mobile", count: 5},
  { name: "PHP Scripts", count: 4},
  { name: ".NET", count: 1 },
  { name: "Plugins", count: 2 },
   { name: "Apps", count: 5},
  { name: "Edge Animated Templates", count: 4},
];
const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];
const ratingOptions = [5, 4];

// --- Filter Logic ---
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

// --- Sidebar Filter Component ---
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
    <aside className="hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start sticky top-[100px] border border-gray-200 animate__animated animate__fadeInLeft">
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

// --- Template Card Component ---
const TemplateCard = ({ template }) => (
  <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-[200px] flex flex-col md:flex-row">
    {/* Image */}
    <div className="h-32 md:h-auto flex-shrink-0 relative">
      <img
        src={template.image}
        alt={template.name}
        className="h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      {/* Category badge */}
      <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
        {template.category}
      </span>
    </div>
    {/* Card Content */}
    <div className="flex-1 p-6 flex flex-col gap-2 justify-between">
      <div>
        <h3 className="font-bold text-xl text-blue-900 truncate">{template.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{template.description}</p>
        <p className="text-sm text-gray-700">Software Version : 2.3.123</p>
        <p className="text-sm text-gray-700">File Types Included :</p>
        <div className="flex flex-wrap gap-1 ">
          {template.tags.map((tag, idx) => (
            <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="flex flex-col justify-between items-end p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
      <span className={`font-bold  mr-9 text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>
        {template.price}
      </span>
      <span className="text-xs text-gray-500 mt-1 mr-9">({template.sales} sales)</span>
      <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
        <span className="flex mt-1 gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 mr-2 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
              fill="currentColor"
            />
          ))}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-1">Last Updated: 21st June 2025</p>
      <div className="flex mr-3">
        <ShoppingCart size={25} className="mt-5 cursor-pointer mr-3" />
        <button className="mt-3 bg-[#087096] cursor-pointer text-white rounded-full px-4 py-2 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition flex items-center gap-1 shadow shadow-blue-400">
          Live Preview
        </button>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---
const ExpressTemplates = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);

  const filteredTemplates = filterTemplates(templates, filters, search);
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
    if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
    if (sort === "sales") return b.sales - a.sales;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const perPage = 4;
  const totalPages = Math.ceil(sortedTemplates.length / perPage);
  const paginatedTemplates = sortedTemplates.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[85px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl font-bold mb-10">Popular Express Templates</h2>
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search Express templates..."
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
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {paginatedTemplates.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No templates found. Try different filters.
              </div>
            ) : (
              <>
                {paginatedTemplates.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))}
                {/* Pagination */}
                <div className="flex justify-center mt-8 gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-3 py-1 rounded border bg-white text-blue-700 border-blue-200 hover:bg-blue-50 disabled:opacity-50"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`px-3 py-1 rounded border ${
                        page === i + 1
                          ? "bg-blue-700 text-white border-blue-700"
                          : "bg-white text-blue-700 border-blue-200 hover:bg-blue-50"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                    disabled={page === totalPages}
                    className="px-3 py-1 rounded border bg-white text-blue-700 border-blue-200 hover:bg-blue-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ExpressTemplates;
