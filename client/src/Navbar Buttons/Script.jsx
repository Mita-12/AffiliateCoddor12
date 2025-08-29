// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { Code, ShoppingCart, Star, Search, ChevronDown, ChevronUp, X, Zap } from "lucide-react";

// const scripts = [
//   {
//     id: 1,
//     name: "Ecommerce Cart (React)",
//     description: "A fully functional cart system with Redux integration for React apps.",
//     price: "$49.99",
//     image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "React",
//     isFree: false,
//     rating: 5,
//     sales: 320,
//     tags: ["React", "Redux", "TypeScript"],
//     language: "JavaScript",
//   },
//   {
//     id: 2,
//     name: "Python Web Scraper",
//     description: "Scrape data from any website with BeautifulSoup and requests.",
//     price: "$29.99",
//     image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "Python",
//     isFree: false,
//     rating: 4,
//     sales: 210,
//     tags: ["Automation", "BeautifulSoup", "Data Extraction"],
//     language: "Python",
//   },
//   {
//     id: 3,
//     name: "Authentication API (Node.js)",
//     description: "JWT-based auth system with Express and MongoDB.",
//     price: "$0.00",
//     image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "Node.js",
//     isFree: true,
//     rating: 4,
//     sales: 450,
//     tags: ["JWT", "MongoDB", "REST API"],
//     language: "JavaScript",
//   },
//   {
//     id: 4,
//     name: "AI Chatbot (Python)",
//     description: "GPT-3 powered chatbot with customizable responses.",
//     price: "$79.99",
//     image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "AI",
//     isFree: false,
//     rating: 5,
//     sales: 180,
//     tags: ["OpenAI", "NLP", "Machine Learning"],
//     language: "Python",
//   },
//   {
//     id: 5,
//     name: "React Dashboard (Admin Panel)",
//     description: "Modern admin dashboard with charts, tables, and dark mode.",
//     price: "$59.99",
//     image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "React",
//     isFree: false,
//     rating: 5,
//     sales: 290,
//     tags: ["Material UI", "Responsive", "Themes"],
//     language: "JavaScript",
//   },
//   {
//     id: 6,
//     name: "Discord Bot (JavaScript)",
//     description: "Multi-purpose Discord bot with moderation and music commands.",
//     price: "$39.99",
//     image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
//     category: "Discord",
//     isFree: false,
//     rating: 4,
//     sales: 175,
//     tags: ["Discord.js", "Automation", "Bots"],
//     language: "JavaScript",
//   },
// ];

// const categories = [
//   { name: "React", count: 2 },
//   { name: "Python", count: 2 },
//   { name: "Node.js", count: 1 },
//   { name: "AI", count: 1 },
//   { name: "Discord", count: 1 },
// ];

// const languages = ["JavaScript", "Python", "TypeScript"];

// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];

// const ratingOptions = [5, 4, 3, 2, 1];

// function filterScripts(scripts, filters, search) {
//   return scripts.filter((script) => {
//     if (filters.category.length && !filters.category.includes(script.category)) return false;
//     if (filters.language.length && !filters.language.includes(script.language)) return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && script.isFree) return true;
//       if (filters.price.includes("paid") && !script.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(script.rating)) return false;
//     if (search && !script.name.toLowerCase().includes(search.toLowerCase())) return false;
//     return true;
//   });
// }

// function FilterSidebar({ filters, setFilters, isMobile = false, onClose }) {
//   const handleCheckbox = (type, value) => {
//     setFilters((prev) => ({
//       ...prev,
//       [type]: prev[type].includes(value)
//         ? prev[type].filter((v) => v !== value)
//         : [...prev[type], value],
//     }));
//   };

//   return (
//     <aside className={`${isMobile ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:hidden' : 'hidden lg:block w-64 bg-white shadow rounded-xl p-6 h-fit lg:sticky lg:top-[100px] border border-gray-200'}`}>
//       {isMobile && (
//         <div className="flex items-center justify-between mb-6">
//           <h3 className="text-xl font-bold text-gray-800">Filters</h3>
//           <button onClick={onClose} className="p-1">
//             <X size={24} />
//           </button>
//         </div>
//       )}
      
//       {/* Category */}
//       <div className="mb-6">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Category</h4>
//         <div className={`${isMobile ? 'grid grid-cols-2 gap-2' : 'space-y-2'}`}>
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
      
//       {/* Language */}
//       <div className="mb-6 border-t pt-4 border-gray-200">
//         <h4 className="text-lg font-semibold text-gray-700 mb-3">Language</h4>
//         <div className="space-y-2">
//           {languages.map((lang) => (
//             <label key={lang} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.language.includes(lang)}
//                 onChange={() => handleCheckbox("language", lang)}
//                 className="accent-[#086097]"
//               />
//               <span className="text-gray-700">{lang}</span>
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
      
//       {isMobile && (
//         <button 
//           onClick={onClose}
//           className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium"
//         >
//           Apply Filters
//         </button>
//       )}
//     </aside>
//   );
// }

// const ScriptCard = ({ script }) => {
//   const navigate = useNavigate();

//   const handleDetails = () => {
//     navigate('/livepreview2');
//   };

//   return (
//     <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto sm:h-[200px] flex flex-col sm:flex-row">
//       {/* Image */}
//       <div className="w-full sm:w-1/3 h-48 sm:h-full flex-shrink-0 relative">
//         <img
//           src={script.image}
//           alt={script.name}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//         />
//         {/* Language badge */}
//         <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//           {script.language}
//         </span>
//       </div>
      
//       {/* Card Content */}
//       <div className="flex-1 p-4 flex flex-col justify-between">
//         <div>
//           <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">{script.name}</h3>
//           <p className="text-gray-600 text-sm mt-1 line-clamp-2">{script.description}</p>
//           <div className="flex flex-wrap gap-1 mt-2">
//             {script.tags.map((tag, idx) => (
//               <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
//                 {tag}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
      
//       {/* Right Side */}
//       <div className="w-full sm:w-1/4 flex flex-row sm:flex-col justify-between items-start sm:items-end p-4 bg-blue-50 border-t border-blue-100 sm:border-t-0 sm:border-l">
//         <div className="flex flex-col sm:items-end">
//           <span className={`font-bold text-lg ${script.isFree ? "text-green-600" : "text-blue-700"}`}>
//             {script.price}
//           </span>
//           <span className="text-xs text-gray-500">({script.sales} sales)</span>
//         </div>
        
//         <div className="flex items-center gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${i < script.rating ? "text-yellow-400" : "text-gray-300"}`}
//               fill="currentColor"
//             />
//           ))}
//         </div>
        
//         <div className="flex items-center mt-2 sm:mt-0">
//           <ShoppingCart size={18} className="mr-2" />
//           <button 
//             onClick={handleDetails}
//             className="bg-[#087096] cursor-pointer text-white rounded-full px-4 py-1 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition shadow shadow-blue-400"
//           >
//            Live Preview
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ScriptSelling = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     language: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
  
//   const filteredScripts = filterScripts(scripts, filters, search);
  
//   const sortedScripts = [...filteredScripts].sort((a, b) => {
//     if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
//     if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
//     if (sort === "sales") return b.sales - a.sales;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
//   });
  
//   const perPage = 6;
//   const totalPages = Math.ceil(sortedScripts.length / perPage);
//   const paginatedScripts = sortedScripts.slice((page - 1) * perPage, page * perPage);
  
//   useEffect(() => {
//     setPage(1);
//   }, [filters, search, sort]);

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[160px] sm:mt-[80px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
//         <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10">
//           <Code className="inline mr-2 text-blue-600" size={32} />
//           Premium Scripts Marketplace
//         </h2>
        
//         {/* Mobile Filter Toggle */}
//         <button 
//           className="lg:hidden mb-4 flex items-center justify-between w-full bg-white px-4 py-3 rounded-lg shadow border border-gray-200"
//           onClick={() => setSidebarOpen(true)}
//         >
//           <span>Filters</span>
//           <ChevronDown />
//         </button>
        
//         {/* Mobile Sidebar */}
//         {sidebarOpen && (
//           <div className="lg:hidden fixed inset-0 z-50 bg-white p-6 overflow-y-auto">
//             <FilterSidebar 
//               filters={filters} 
//               setFilters={setFilters} 
//               isMobile={true}
//               onClose={() => setSidebarOpen(false)}
//             />
//           </div>
//         )}
        
//         {/* Search and Sort */}
//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
//             <Search className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search scripts (e.g., 'React', 'Python')..."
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
//               <option value="sales">Best Sellers</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>
        
//         {/* Main Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           {/* Desktop Sidebar */}
//           <FilterSidebar 
//             filters={filters} 
//             setFilters={setFilters} 
//             isMobile={false}
//           />
          
//           {/* Scripts Grid */}
//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {paginatedScripts.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
//                 No scripts found. Try adjusting your filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-5 sm:gap-7">
//                   {paginatedScripts.map((script) => (
//                     <ScriptCard key={script.id} script={script} />
//                   ))}
//                 </div>
                
//                 {/* Pagination */}
//                 {totalPages > 1 && (
//                   <div className="flex justify-center mt-8 gap-2">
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

// export default ScriptSelling;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import axios from "axios";
import { ShoppingCart, Star, Search, ChevronDown, X } from "lucide-react";
import "animate.css";

const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];

const ratingOptions = [5, 4, 3, 2, 1];

function filterTemplates(templates, filters, search) {
  return templates.filter((tpl) => {
    if (filters.price.length) {
      if (filters.price.includes("free") && tpl.isFree) return true;
      if (filters.price.includes("paid") && !tpl.isFree) return true;
      return false;
    }
    if (filters.rating.length && !filters.rating.includes(tpl.productRating)) return false;
    if (search && !tpl.productName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

function FilterSidebar({ filters, setFilters, isMobile = false, onClose }) {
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

      {/* Price Filter */}
      <div className="mb-6">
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

      {/* Rating Filter */}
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
        <button onClick={onClose} className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium">
          Apply Filters
        </button>
      )}
    </aside>
  );
}

const TemplateCard = ({ template }) => {
  const navigate = useNavigate();

  const handleDetails = () => {
    navigate(`/livepreview2/${template.id}`);
  };

  return (
    <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto sm:h-[200px] flex flex-col sm:flex-row">
      <div className="w-full sm:w-1/3 h-48 sm:h-full flex-shrink-0 relative">
        <img
          src={`http://localhost:3000/uploads/${template.productImage}`}
          alt={template.productName}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
          {template.productCategory}
        </span>
      </div>
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg sm:text-xl text-blue-900 line-clamp-1">{template.productName}</h3>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{template.productDescription}</p>
          <p className="text-sm text-gray-700 mt-2">Script Language: {template.language}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {template.tags?.map((tag, idx) => (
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
            {template.productPrice}
          </span>
          <span className="text-xs text-gray-500">({template.sales || 0} sales)</span>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < template.productRating ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" />
          ))}
        </div>
        <div className="flex items-center mt-2 sm:mt-0">
          <ShoppingCart size={18} className="mr-2" />
          <button onClick={handleDetails} className="bg-[#087096] text-white rounded-full px-4 py-1 text-sm font-semibold hover:bg-blue-800 transition">
            Live Preview
          </button>
        </div>
      </div>
    </div>
  );
};

const ScriptTemplates = () => {
  const [allTemplates, setAllTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ price: [], rating: [] });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/product/getProductsByCategory/code");
        if (res.data.success) {
          setAllTemplates(res.data.products);
        }
      } catch (error) {
        console.error("Failed to fetch templates", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  const filteredTemplates = filterTemplates(allTemplates, filters, search);

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    const priceA = parseFloat(a.productPrice?.replace("$", "") || 0);
    const priceB = parseFloat(b.productPrice?.replace("$", "") || 0);

    if (sort === "price_low") return priceA - priceB;
    if (sort === "price_high") return priceB - priceA;
    if (sort === "sales") return (b.sales || 0) - (a.sales || 0);
    if (sort === "rating") return b.productRating - a.productRating;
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
      <div className="min-h-screen mt-[160px] sm:mt-[80px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10">Script Templates</h2>

        <button className="lg:hidden mb-4 flex items-center justify-between w-full bg-white px-4 py-3 rounded-lg shadow border border-gray-200" onClick={() => setSidebarOpen(true)}>
          <span>Filters</span>
          <ChevronDown />
        </button>

        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-white p-6 overflow-y-auto">
            <FilterSidebar filters={filters} setFilters={setFilters} isMobile={true} onClose={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* Search & Sort */}
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search scripts..."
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
          <FilterSidebar filters={filters} setFilters={setFilters} isMobile={false} />
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {loading ? (
              <div className="text-center py-10 text-gray-500">Loading templates...</div>
            ) : paginatedTemplates.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No script templates found.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:gap-7">
                  {paginatedTemplates.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center mt-8 gap-2">
                    <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50">
                      &lt;
                    </button>
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPage(idx + 1)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                          page === idx + 1
                            ? "bg-[#086097] text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                    <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50">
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

export default ScriptTemplates;
