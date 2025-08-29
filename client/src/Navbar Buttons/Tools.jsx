// import React, { useState, useEffect } from "react";
// import Footer from "../pages/Footer";
// import Navbar from "../pages/Navbar";
// import "animate.css";
// import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, Download, Code, Cpu, Database, Server, Smartphone } from "lucide-react";

// // --- Data ---
// const tools = [
//   {
//     id: 1,
//     name: "Code Optimizer Pro",
//     description: "Advanced code optimization tool with AI-powered suggestions for performance improvements.",
//     price: "$49.99",
//     image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg",
//     category: "Development",
//     isFree: false,
//     rating: 5,
//     downloads: 1120,
//     tags: ["AI", "optimization", "performance"],
//     version: "2.3.1",
//     fileTypes: ["Windows", "Mac", "Linux"],
//     lastUpdated: "15th June 2025"
//   },
//   {
//     id: 2,
//     name: "Database Visualizer",
//     description: "Visualize and manage your database schemas with intuitive diagrams and query tools.",
//     price: "$29.99",
//     image: "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg",
//     category: "Database",
//     isFree: false,
//     rating: 4,
//     downloads: 880,
//     tags: ["SQL", "NoSQL", "visualization"],
//     version: "1.8.4",
//     fileTypes: ["Windows", "Mac"],
//     lastUpdated: "10th June 2025"
//   },
//   {
//     id: 3,
//     name: "API Tester",
//     description: "Complete REST API testing solution with automated testing and documentation generation.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg",
//     category: "Development",
//     isFree: true,
//     rating: 4,
//     downloads: 2300,
//     tags: ["REST", "testing", "documentation"],
//     version: "3.0.2",
//     fileTypes: ["Cross-platform"],
//     lastUpdated: "20th June 2025"
//   },
//   {
//     id: 4,
//     name: "Server Monitor",
//     description: "Real-time server monitoring with alerts and performance analytics dashboard.",
//     price: "$79.99",
//     image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
//     category: "DevOps",
//     isFree: false,
//     rating: 5,
//     downloads: 560,
//     tags: ["monitoring", "analytics", "alerts"],
//     version: "4.1.0",
//     fileTypes: ["Linux", "Windows Server"],
//     lastUpdated: "18th June 2025"
//   },
//   {
//     id: 5,
//     name: "Mobile Debugger",
//     description: "Comprehensive debugging tool for iOS and Android applications with real-time logs.",
//     price: "$39.99",
//     image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg",
//     category: "Mobile",
//     isFree: false,
//     rating: 4,
//     downloads: 770,
//     tags: ["iOS", "Android", "debugging"],
//     version: "2.5.3",
//     fileTypes: ["Mac", "Windows"],
//     lastUpdated: "12th June 2025"
//   },
//   {
//     id: 6,
//     name: "Cloud Migrator",
//     description: "Automated tool for migrating applications between cloud providers with minimal downtime.",
//     price: "$149.99",
//     image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg",
//     category: "DevOps",
//     isFree: false,
//     rating: 5,
//     downloads: 340,
//     tags: ["AWS", "Azure", "GCP"],
//     version: "1.2.0",
//     fileTypes: ["Cross-platform"],
//     lastUpdated: "5th June 2025"
//   },
//   {
//     id: 7,
//     name: "UI Prototyper",
//     description: "Rapid prototyping tool for creating interactive UI mockups with drag-and-drop components.",
//     price: "$59.99",
//     image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
//     category: "Design",
//     isFree: false,
//     rating: 4,
//     downloads: 650,
//     tags: ["prototyping", "UI", "design"],
//     version: "3.7.1",
//     fileTypes: ["Windows", "Mac"],
//     lastUpdated: "14th June 2025"
//   },
//   {
//     id: 8,
//     name: "Code Security Scanner",
//     description: "Automated security vulnerability scanner for your codebase with detailed reports.",
//     price: "$89.99",
//     image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg",
//     category: "Security",
//     isFree: false,
//     rating: 5,
//     downloads: 980,
//     tags: ["security", "vulnerability", "scanning"],
//     version: "2.0.4",
//     fileTypes: ["Cross-platform"],
//     lastUpdated: "19th June 2025"
//   },
//   {
//     id: 9,
//     name: "Data Analyzer",
//     description: "Powerful data analysis tool with machine learning capabilities and visualization.",
//     price: "$0.00",
//     image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
//     category: "Data Science",
//     isFree: true,
//     rating: 4,
//     downloads: 1800,
//     tags: ["analysis", "ML", "visualization"],
//     version: "1.9.2",
//     fileTypes: ["Windows", "Mac", "Linux"],
//     lastUpdated: "17th June 2025"
//   },
//   {
//     id: 10,
//     name: "Network Simulator",
//     description: "Virtual network environment for testing and simulating complex network configurations.",
//     price: "$129.99",
//     image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
//     category: "Networking",
//     isFree: false,
//     rating: 5,
//     downloads: 420,
//     tags: ["networking", "simulation", "testing"],
//     version: "3.2.1",
//     fileTypes: ["Windows", "Linux"],
//     lastUpdated: "11th June 2025"
//   },
//   {
//     id: 11,
//     name: "Mobile Performance Toolkit",
//     description: "All-in-one solution for analyzing and optimizing mobile app performance.",
//     price: "$69.99",
//     image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg",
//     category: "Mobile",
//     isFree: false,
//     rating: 5,
//     downloads: 720,
//     tags: ["mobile", "performance", "optimization"],
//     version: "2.1.5",
//     fileTypes: ["Mac", "Windows"],
//     lastUpdated: "13th June 2025"
//   },
//   {
//     id: 12,
//     name: "CI/CD Automator",
//     description: "Automate your continuous integration and deployment pipelines with this powerful tool.",
//     price: "$99.99",
//     image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
//     category: "DevOps",
//     isFree: false,
//     rating: 5,
//     downloads: 1200,
//     tags: ["CI/CD", "automation", "pipeline"],
//     version: "4.0.0",
//     fileTypes: ["Cross-platform"],
//     lastUpdated: "21st June 2025"
//   }
// ];

// const categories = [
//   { name: "Development", icon: <Code className="w-4 h-4" />, count: 5 },
//   { name: "Database", icon: <Database className="w-4 h-4" />, count: 4 },
//   { name: "DevOps", icon: <Server className="w-4 h-4" />, count: 3 },
//   { name: "Mobile", icon: <Smartphone className="w-4 h-4" />, count: 5 },
//   { name: "Security", icon: <Cpu className="w-4 h-4" />, count: 2 },
//   { name: "Design", count: 3 },
//   { name: "Data Science", count: 2 },
//   { name: "Networking", count: 1 }
// ];

// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" }
// ];

// const ratingOptions = [5, 4, 3, 2, 1];

// // Filter function
// function filterTools(tools, filters, search) {
//   return tools.filter((tool) => {
//     // Category filter
//     if (filters.category.length > 0 && !filters.category.includes(tool.category)) {
//       return false;
//     }
    
//     // Price filter
//     if (filters.price.length > 0) {
//       if (filters.price.includes("free") && !tool.isFree) return false;
//       if (filters.price.includes("paid") && tool.isFree) return false;
//     }
    
//     // Rating filter
//     if (filters.rating.length > 0 && !filters.rating.includes(tool.rating)) {
//       return false;
//     }
    
//     // Search filter
//     if (search && !tool.name.toLowerCase().includes(search.toLowerCase())) {
//       return false;
//     }
    
//     return true;
//   });
// }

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
//     <aside className={`${open ? 'block' : 'hidden'} lg:block w-full lg:w-64 bg-white shadow rounded-xl p-6 h-fit lg:self-start lg:sticky lg:top-[100px] border border-gray-200 animate__animated animate__fadeInLeft`}>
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
//               <div className="flex items-center">
//                 <input
//                   type="checkbox"
//                   checked={filters.category.includes(cat.name)}
//                   onChange={() => handleCheckbox("category", cat.name)}
//                   className="accent-[#086097]"
//                 />
//                 <span className="text-gray-700 ml-2 flex items-center gap-2">
//                   {cat.icon && cat.icon}
//                   {cat.name}
//                 </span>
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
//     </aside>
//   );
// }

// const ToolCard = ({ tool }) => (
//   <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto md:h-[200px] flex flex-col md:flex-row">
//     {/* Image */}
//     <div className="h-48 md:h-full flex-shrink-0 md:w-1/3">
//       <img
//         src={tool.image}
//         alt={tool.name}
//         className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//       />
//       {/* Category badge */}
//       <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
//         {tool.category}
//       </span>
//     </div>
    
//     {/* Card Content */}
//     <div className="flex-1 p-4 md:p-6 flex flex-col gap-2 justify-between">
//       <div>
//         <h3 className="font-bold text-lg md:text-xl text-blue-900 truncate">{tool.name}</h3>
//         <p className="text-gray-600 text-sm mt-1 line-clamp-2">{tool.description}</p>
//         <p className="text-xs md:text-sm text-gray-700 mt-2">Version: {tool.version}</p>
//         <p className="text-xs md:text-sm text-gray-700">Platforms: {tool.fileTypes.join(", ")}</p>
//         <div className="flex flex-wrap gap-1 mt-2">
//           {tool.tags.map((tag, idx) => (
//             <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
    
//     {/* Right Sidebar */}
//     <div className="flex flex-row md:flex-col justify-between items-start md:items-end p-4 md:p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
//       <div className="flex flex-col items-start md:items-end">
//         <span className={`font-bold text-md md:text-lg ${tool.isFree ? "text-green-600" : "text-blue-700"}`}>
//           {tool.price}
//         </span>
//         <span className="text-xs text-gray-500 mt-1">({tool.downloads} downloads)</span>
//         <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//           <span className="flex gap-1">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <Star
//                 key={i}
//                 className={`w-4 h-4 ${i < tool.rating ? "text-yellow-400" : "text-gray-300"}`}
//                 fill="currentColor"
//               />
//             ))}
//           </span>
//         </div>
//         <p className="text-xs text-gray-400 mt-1">Updated: {tool.lastUpdated}</p>
//       </div>
//       <div className="flex gap-2 mt-2 md:mt-4">
//         <Download size={20} className="text-blue-600 cursor-pointer hover:text-blue-800" />
//         <ShoppingCart size={20} className="text-blue-600 cursor-pointer hover:text-blue-800" />
//         <button className="bg-[#087096] text-white rounded-full px-4 py-1 text-sm font-semibold hover:bg-blue-700 transition">
//           Live Demo
//         </button>
//       </div>
//     </div>
//   </div>
// );

// const ToolsPage = () => {
//   const [filters, setFilters] = useState({
//     category: [],
//     price: [],
//     rating: [],
//   });
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("relevance");
//   const [page, setPage] = useState(1);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
  
//   const filteredTools = filterTools(tools, filters, search);
  
//   const sortedTools = [...filteredTools].sort((a, b) => {
//     if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
//     if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
//     if (sort === "downloads") return b.downloads - a.downloads;
//     if (sort === "rating") return b.rating - a.rating;
//     return 0;
//   });
  
//   const perPage = 10;
//   const totalPages = Math.ceil(sortedTools.length / perPage);
//   const paginatedTools = sortedTools.slice((page - 1) * perPage, page * perPage);
  
//   useEffect(() => {
//     setPage(1);
//   }, [filters, search, sort]);

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-[60px] sm:mt-[80px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
//         <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10 text-[#0e3558]">Developer Tools Marketplace</h2>
        
//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//             <button 
//                      className="lg:hidden mb-4 flex items-center justify-between w-full bg-white px-4 py-3 rounded-lg shadow border border-gray-200"
//                      onClick={() => setSidebarOpen(true)}
//                    >
//                      <span>Filters</span>
//                      <ChevronDown />
//                    </button>
//           <div className="flex items-center w-full bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
//             <Search className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search tools..."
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
//               <option value="downloads">Most Popular</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>
        
//         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
//           <div className="w-full lg:w-1/4">
//             <FilterSidebar 
//               filters={filters} 
//               setFilters={setFilters} 
//               open={sidebarOpen}
//               setOpen={setSidebarOpen}
//             />
//           </div>
          
//           <div className="w-full lg:w-3/4 flex flex-col gap-6">
//             {paginatedTools.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
//                 No tools found. Try different filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-5">
//                   {paginatedTools.map((tool) => (
//                     <ToolCard key={tool.id} tool={tool} />
//                   ))}
//                 </div>
                
//                 {/* Pagination */}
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

// export default ToolsPage;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import axios from "axios";
import { ShoppingCart, Star, Search, ChevronDown, X } from "lucide-react";
import "animate.css";

// --- Constants ---
const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];
const ratingOptions = [5, 4, 3, 2, 1];

// --- Filter Logic ---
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

// --- Sidebar ---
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
          <button onClick={onClose} className="p-1"><X size={24} /></button>
        </div>
      )}

      {/* Price */}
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

      {isMobile && (
        <button onClick={onClose} className="w-full mt-6 bg-[#086097] text-white py-2 rounded-lg font-medium">
          Apply Filters
        </button>
      )}
    </aside>
  );
}

// --- Template Card ---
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
          <p className="text-sm text-gray-700 mt-2">Language: {template.language || "N/A"}</p>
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
          <button
            onClick={handleDetails}
            className="bg-[#087096] text-white rounded-full px-4 py-1 text-sm font-semibold hover:bg-blue-800 transition"
          >
            Live Preview
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main Page ---
const ToolsTemplates = () => {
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
        const res = await axios.get("http://localhost:3000/api/product/getProductsByCategory/Tools");
        if (res.data.success) {
          setAllTemplates(res.data.products);
        }
      } catch (error) {
        console.error("Failed to fetch tools", error);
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
        <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10">Developer Tools</h2>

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
              placeholder="Search developer tools..."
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
                No tools found.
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
                    <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="w-8 h-8 rounded-full flex items-center justify-center font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50">&lt;</button>
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPage(idx + 1)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                          page === idx + 1 ? "bg-[#086097] text-white" : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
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

export default ToolsTemplates;
