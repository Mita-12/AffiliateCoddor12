import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp } from "lucide-react";
import "animate.css";

// --- Angular Templates Data ---
const templates = [
  {
    id: 1,
    name: "Angular Ecommerce Dashboard",
    description: "Complete ecommerce solution with product management and cart functionality.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/210643/pexels-photo-210643.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Ecommerce",
    isFree: false,
    rating: 5,
    sales: 215,
    tags: ["Angular", "Material", "Ecommerce"],
    version: "Angular 15+"
  },
  {
    id: 2,
    name: "Angular Admin Panel",
    description: "Feature-rich admin dashboard with charts, tables, and responsive layout.",
    price: "$59.99",
    image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Admin",
    isFree: false,
    rating: 5,
    sales: 178,
    tags: ["Angular", "Dashboard", "Charts"],
    version: "Angular 16+"
  },
  {
    id: 3,
    name: "Angular Blog Template",
    description: "SSR-enabled blog with markdown support and SEO optimization.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Blog",
    isFree: true,
    rating: 4,
    sales: 342,
    tags: ["Angular", "SSR", "Blog"],
    version: "Angular 14+"
  },
  {
    id: 4,
    name: "Angular Portfolio Template",
    description: "Minimal portfolio with animations and project showcase.",
    price: "$29.99",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Portfolio",
    isFree: false,
    rating: 4,
    sales: 124,
    tags: ["Angular", "Portfolio", "Animations"],
    version: "Angular 15+"
  },
  {
    id: 5,
    name: "Angular SaaS Template",
    description: "Complete SaaS application with authentication and subscription flows.",
    price: "$69.99",
    image: "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "SaaS",
    isFree: false,
    rating: 5,
    sales: 98,
    tags: ["Angular", "SaaS", "Auth"],
    version: "Angular 16+"
  },
  {
    id: 6,
    name: "Angular Material UI Kit",
    description: "Collection of 50+ reusable Angular Material components with dark mode.",
    price: "$34.99",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "UI Kit",
    isFree: false,
    rating: 4,
    sales: 287,
    tags: ["Angular", "Material", "Components"],
    version: "Angular 15+"
  },
  {
    id: 7,
    name: "Angular Authentication Template",
    description: "Complete auth flows with Firebase integration.",
    price: "$24.99",
    image: "https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Authentication",
    isFree: false,
    rating: 4,
    sales: 156,
    tags: ["Angular", "Auth", "Firebase"],
    version: "Angular 16+"
  },
  {
    id: 8,
    name: "Angular Real Estate Template",
    description: "Property listing with map integration and search filters.",
    price: "$39.99",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Real Estate",
    isFree: false,
    rating: 5,
    sales: 112,
    tags: ["Angular", "Real Estate", "Maps"],
    version: "Angular 15+"
  },
  {
    id: 9,
    name: "Angular Learning Management System",
    description: "LMS template with courses, quizzes, and student dashboard.",
    price: "$59.99",
    image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Education",
    isFree: false,
    rating: 5,
    sales: 87,
    tags: ["Angular", "LMS", "Courses"],
    version: "Angular 16+"
  },
  {
    id: 10,
    name: "Angular Minimal Blog",
    description: "Lightweight blog with markdown support and dark mode.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/35550/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    category: "Blog",
    isFree: true,
    rating: 4,
    sales: 231,
    tags: ["Angular", "Blog", "Minimal"],
    version: "Angular 14+"
  },
  {
    id: 11,
    name: "Angular Restaurant Template",
    description: "Food ordering template with menu management and online reservation.",
    price: "$34.99",
    image: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Restaurant",
    isFree: false,
    rating: 4,
    sales: 143,
    tags: ["Angular", "Restaurant", "Menu"],
    version: "Angular 15+"
  },
  {
    id: 12,
    name: "Angular Social Network Template",
    description: "Social media template with posts, comments, and user profiles.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Social",
    isFree: false,
    rating: 5,
    sales: 132,
    tags: ["Angular", "Social", "Posts"],
    version: "Angular 16+"
  }
];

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
  { name: "Social", count: 1 }
];

const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" }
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
                 {r} & up
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

const TemplateCard = ({ template }) => (
  <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-[200px] flex flex-col md:flex-row">
    <div className="w-1/3 h-full flex-shrink-0 relative">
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
        <h3 className="font-bold text-xl text-blue-900 truncate">{template.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{template.description}</p>
        <p className="text-sm text-gray-700 mt-2">{template.version}</p>
        <p className="text-sm text-gray-700 mt-1">Features:</p>
        <div className="flex flex-wrap gap-1 mt-1">
          {Array.isArray(template.tags) && template.tags.length > 0 ? (
            template.tags.map((tag, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
                {tag}
              </span>
            ))
          ) : (
            <span className="text-gray-500 text-xs">No tags available</span>
          )}
        </div>
      </div>
    </div>
    
    <div className="w-1/4 flex flex-col justify-between items-end p-4 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
      <span className={`font-bold text-lg ${template.isFree ? "text-green-600" : "text-blue-700"}`}>
        {template.price}
      </span>
      <span className="text-xs text-gray-500">({template.sales} sales)</span>
      
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < template.rating ? "text-yellow-400" : "text-gray-300"}`}
            fill="currentColor"
          />
        ))}
      </div>
      
      <p className="text-xs text-gray-400">Last Updated: 21st June 2025</p>
      
      <div className="flex items-center mt-2">
        <ShoppingCart size={18} className="mr-2" />
        <button className="bg-[#087096] cursor-pointer text-white rounded-full px-4 py-1 text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition shadow shadow-blue-400">
          Live Preview
        </button>
      </div>
    </div>
  </div>
);

const Templates = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Validate templates data
  const validatedTemplates = templates.map((tpl) => ({
    ...tpl,
    tags: Array.isArray(tpl.tags) ? tpl.tags : [],
  }));

  const filteredTemplates = filterTemplates(validatedTemplates, filters, search);
  
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sort === "price_low") {
      const aPrice = a.price && a.price.startsWith("$") ? (a.price === "$0.00" ? 0 : parseFloat(a.price.slice(1))) : 0;
      const bPrice = b.price && b.price.startsWith("$") ? (b.price === "$0.00" ? 0 : parseFloat(b.price.slice(1))) : 0;
      return aPrice - bPrice;
    }
    if (sort === "price_high") {
      const aPrice = a.price && a.price.startsWith("$") ? (a.price === "$0.00" ? 0 : parseFloat(a.price.slice(1))) : 0;
      const bPrice = b.price && b.price.startsWith("$") ? (b.price === "$0.00" ? 0 : parseFloat(b.price.slice(1))) : 0;
      return bPrice - aPrice;
    }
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
        <h2 className="text-center text-4xl font-bold mb-10">Popular Angular Templates</h2>
        
        {/* Mobile Filter Toggle */}
        <button 
          className="lg:hidden mb-4 flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow border border-gray-200"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <span>Filters</span>
          {sidebarOpen ? <ChevronUp /> : <ChevronDown />}
        </button>
        
        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="lg:hidden mb-6 animate__animated animate__fadeIn">
            <FilterSidebar 
              filters={filters} 
              setFilters={setFilters} 
              open={sidebarOpen} 
              setOpen={setSidebarOpen} 
            />
          </div>
        )}
        
        {/* Search and Sort */}
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search Angular templates..."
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
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <FilterSidebar 
            filters={filters} 
            setFilters={setFilters} 
            open={sidebarOpen} 
            setOpen={setSidebarOpen} 
          />
          
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {paginatedTemplates.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No templates found. Try different filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-7">
                  {paginatedTemplates
                    .filter((template) => template && template.id) // Ensure valid templates
                    .map((template) => (
                      <TemplateCard key={template.id} template={template} />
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

export default Templates;