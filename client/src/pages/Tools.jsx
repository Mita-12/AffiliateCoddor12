// import React from 'react'
// import Navbar from './Navbar';
// import Footer from './Footer';
// import 'animate.css';
// const games = [
//   {
//     id: 1,
//     name: "Space Invaders JS",
//     description: "Classic arcade game reimagined in JavaScript.",
//     price: "$14.99",
//     image: "https://images.pexels.com/photos/210585/pexels-photo-210585.jpeg?auto=compress&cs=tinysrgb&w=600",
//     featured: true,
//   },
//   {
//     id: 2,
//     name: "Snake Game",
//     description: "Retro snake game built with vanilla JavaScript.",
//     price: "$9.99",
//     image: "https://images.pexels.com/photos/735911/pexels-photo-735911.jpeg?auto=compress&cs=tinysrgb&w=600",
//     featured: false,
//   },
//   {
//     id: 3,
//     name: "Memory Match",
//     description: "Test your memory with this fun card-matching game.",
//     price: "$7.99",
//     image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600",
//     featured: false,
//   },
//   {
//     id: 4,
//     name: "Platform Jumper",
//     description: "Jump, dash, and collect coins in this 2D platformer.",
//     price: "$12.99",
//     image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600",
//     featured: false,
//   },
// ];

// const banners = [
//   {
//     id: 1,
//     title: "Game Launch Sale!",
//     subtitle: "All games 20% off for a limited time.",
//     image: "https://images.pexels.com/photos/316095/pexels-photo-316095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//   },
//   {
//     id: 2,
//     title: "Buy 2, Get 1 Free",
//     subtitle: "Mix and match any games in your cart.",
//     image: "https://images.pexels.com/photos/3561339/pexels-photo-3561339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//   },
// ];
// const Tools = () => {
//   return (
//     <div>
//       <div className=" mt-[80px]  min-h-screen text-white">
//       <Navbar />
//       {/* Banner Carousel */}
//       <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8">
//         <div className="flex w-full h-48 md:h-64 overflow-x-auto snap-x snap-mandatory">
//           {banners.map((banner) => (
//             <div key={banner.id} className="w-full flex-shrink-0 snap-start relative group">
//               <img
//                 src={banner.image}
//                 alt={banner.title}
//                 className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
//                 loading="lazy"
//               />
//               <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4 text-center text-white">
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

//       {/* Games Section */}
//       <div className="container mx-auto px-4 py-8">
//         <h1 className="text-2xl md:text-3xl text-black font-bold text-center mb-8 animate_animated animate_flipInX">
//           JavaScript Games Collection
//         </h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {games.map((game) => (
//             <div
//               key={game.id}
//               className="text-black rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
//             >
//               <div className="relative overflow-hidden h-40">
//                 <img
//                   src={game.image}
//                   alt={game.name}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                   loading="lazy"
//                 />
//                 {game.featured && (
//                   <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full text-gray-900">
//                     Featured
//                   </div>
//                 )}
//               </div>
//               <div className="p-4">
//                 <h3 className="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
//                   {game.name}
//                 </h3>
//                 <p className="text-black text-sm mb-3">
//                   {game.description}
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <span className="font-bold text-white">{game.price}</span>
//                   <button
//                     // onClick={() => buyGame(game.id)}
//                     className="bg-[#087096] cursor-pointer hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                   >
//               Live Preview
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <Footer />
//     </div>
//     </div>
//   )
// }

// export default Tools

// import React from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';
// import 'animate.css';
// import { ShoppingCart } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const tools = [
//   {
//     id: 1,
//     name: "JavaScript Game Engines",
//     templates: [
//       {
//         id: 101,
//         title: "Phaser Template",
//         price: "$15.99",
//         image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//       {
//         id: 102,
//         title: "Three.js Starter Kit",
//         price: "$19.99",
//         image: "https://images.pexels.com/photos/1037992/pexels-photo-1037992.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Form Builders",
//     templates: [
//       {
//         id: 103,
//         title: "React Hook Form Template",
//         price: "$9.99",
//         image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//       {
//         id: 104,
//         title: "Formik Template",
//         price: "$11.99",
//         image: "https://images.pexels.com/photos/6476582/pexels-photo-6476582.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Admin Dashboards",
//     templates: [
//       {
//         id: 105,
//         title: "Tailwind Dashboard UI",
//         price: "$14.99",
//         image: "https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//       {
//         id: 106,
//         title: "Material UI Dashboard",
//         price: "$17.99",
//         image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
//       },
//     ],
//   },
// ];

// const Tools = () => {

//   const navigate = useNavigate()
//   return (
//     <div className="mt-[80px] min-h-screen bg-gray-50">
//       <Navbar />

//       <div className="container mx-auto px-4 py-10">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-12 animate__animated animate__fadeInDown">
//           Developer Tools & Templates
//         </h1>

//         {tools.map((tool) => (
//           <div key={tool.id} className="mb-12">
//             <h2 className="text-2xl font-semibold text-gray-700 mb-6">
//               {tool.name}
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
//               {tool.templates.map((template) => (
//                 <div
//                   key={template.id}
//                   className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
//                 >
//                   <img
//                     src={template.image}
//                     alt={template.title}
//                     className="w-full h-40 object-cover"
//                   />
//                   <div className="p-4">
//                     <h3 className="text-lg font-bold text-gray-800 mb-2">
//                       {template.title}
//                     </h3>
//                     <p className="text-blue-600 font-semibold mb-4">
//                       {template.price}
//                     </p>
//                     <div className="flex justify-between">
//                       <button onClick={() => navigate('/livepreview')} className="bg-[#087096] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
//                         Live Preview
//                       </button>
//                       {/* <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition">
//                         Add to Cart
//                       </button> */}
//                       <ShoppingCart />
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Tools;

// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const demoProjects = [
//   {
//     id: '1',
//     title: 'Real-Time Stock Tracker',
//     shortDescription: 'A .NET 8 and React-based app for tracking stock prices in real time.',
//     language: 'C#, JavaScript',
//     license: 'MIT',
//     price: 49,
//     image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
//     rating: 4.8,
//     numReviews: 32,
//     seller: 'Fred Song',
//   },
//   {
//     id: '2',
//     title: 'Sudoku Solver',
//     shortDescription: 'A fast, interactive Sudoku puzzle solver and generator.',
//     language: 'Python',
//     license: 'GPL-3.0',
//     price: 0,
//     image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
//     rating: 4.5,
//     numReviews: 18,
//     seller: 'freeCodeCamp',
//   },
//   {
//     id: '3',
//     title: 'Personal Portfolio Template',
//     shortDescription: 'A responsive web developer portfolio built with React and Bootstrap.',
//     language: 'JavaScript',
//     license: 'MIT',
//     price: 15,
//     image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
//     rating: 4.9,
//     numReviews: 45,
//     seller: 'Anurag Gahrat',
//   },
//   {
//     id: '4',
//     title: 'Real-Time Analytics Dashboard',
//     shortDescription: 'A Next.js dashboard for streaming and visualizing live data.',
//     language: 'JavaScript, SQL',
//     license: 'Commercial',
//     price: 99,
//     image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
//     rating: 4.7,
//     numReviews: 27,
//     seller: 'Tinybird',
//   },
//   {
//     id: '5',
//     title: 'Metric-Imperial Converter',
//     shortDescription: 'Convert between metric and imperial units with a simple API.',
//     language: 'Node.js',
//     license: 'MIT',
//     price: 0,
//     image: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3e16?auto=format&fit=crop&w=400&q=80',
//     rating: 4.4,
//     numReviews: 21,
//     seller: 'freeCodeCamp',
//   },
// ];

// const trendingProjects = [
//   {
//     id: 't1',
//     title: 'AI Chatbot SDK',
//     image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
//   },
//   {
//     id: 't2',
//     title: 'E-commerce Starter Kit',
//     image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
//   },
//   {
//     id: 't3',
//     title: 'Weather Dashboard',
//     image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
//   },
// ];

// const languageOptions = ["JavaScript", "Python", "C#", "Node.js" ,"Plugins", "WordPress", "Mobile", "PHP Scripts", ".NET", "Edge Animated Templates", "Apps"];
// const licenseOptions = ["MIT", "GPL-3.0", "Commercial"];
// const priceOptions = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];
// const ratingOptions = [5, 4 , 3, 2 ,1];

// function FilterSidebar({ filters, setFilters, onApply }) {
//   const [open, setOpen] = useState({
//     language: true,
//     license: true,
//     price: true,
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

//       {/* Language */}
//       <div className="mb-5">
//         <button
//           className="flex items-center w-full justify-between font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, language: !o.language }))}
//         >
//           Language
//           <span>{open.language ? "−" : "+"}</span>
//         </button>
//         {open.language && (
//           <div className="pl-1 space-y-2">
//             {languageOptions.map((lang) => (
//               <label key={lang} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={filters.language.includes(lang)}
//                   onChange={() => handleCheckbox("language", lang)}
//                   className="accent-[#087096]"
//                 />
//                 <span className="text-gray-700">{lang}</span>
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* License */}
//       <div className="mb-5">
//         <button
//           className="flex items-center w-full justify-between font-semibold text-gray-800 mb-2"
//           onClick={() => setOpen((o) => ({ ...o, license: !o.license }))}
//         >
//           License
//           <span>{open.license ? "−" : "+"}</span>
//         </button>
//         {open.license && (
//           <div className="pl-1 space-y-2">
//             {licenseOptions.map((lic) => (
//               <label key={lic} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={filters.license.includes(lic)}
//                   onChange={() => handleCheckbox("license", lic)}
//                   className="accent-[#087096]"
//                 />
//                 <span className="text-gray-700">{lic}</span>
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Price */}
//       <div>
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
//                   className="accent-[#087096]"
//                 />
//                 <span className="text-gray-700">{p.label}</span>
//               </label>
//             ))}
//           </div>
//         )}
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

// function filterProjects(projects, filters) {
//   return projects.filter((proj) => {
//     // Language (matches if any selected language is in the language string)
//     if (filters.language.length && !filters.language.some(lang => proj.language.includes(lang))) return false;
//     // License
//     if (filters.license.length && !filters.license.includes(proj.license)) return false;
//     // Price
//     if (filters.price.length) {
//       if (filters.price.includes("free") && proj.price === 0) return true;
//       if (filters.price.includes("paid") && proj.price > 0) return true;
//       return false;
//     }
//     return true;
//   });
// }

// function ProjectCard({ project }) {
//   return (
//     <div className="group flex bg-white rounded-xl shadow-md overflow-hidden w-full max-w-3xl min-h-[200px] mx-auto mb-8 hover:shadow-xl transition">
//       <div className="flex-shrink-0 w-48 h-48">
//         <img
//           src={project.image}
//           alt={project.title}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//         />
//       </div>
//       <div className="flex flex-col flex-1 p-6 relative">
//         <h3 className="text-xl font-semibold mb-1 group-hover:text-blue-600 transition">{project.title}</h3>
//         <p className="text-gray-600 mb-2">{project.shortDescription}</p>
//         <div className="text-sm text-gray-500 mb-1">
//           <span className="mr-2"><b>Language:</b> {project.language}</span>
//         </div>
//         <div className="text-sm text-gray-500 mb-1">
//           <span className="mr-2"><b>License:</b> {project.license}</span>
//           <span><b>Price:</b> {project.price ? `$${project.price}` : 'Free'}</span>
//         </div>
//         <div className="flex items-center text-yellow-500 mb-1">
//           <span>⭐ {project.rating}</span>
//           <span className="ml-2 text-gray-400">({project.numReviews} reviews)</span>
//         </div>
//         <div className="text-xs text-gray-400 italic mb-2">
//           Seller: {project.seller}
//         </div>
//         <div className="absolute bottom-6 right-6">
//           <button className="py-2 px-5 rounded bg-[#087096] text-white font-semibold transition hover:bg-blue-700 hover:scale-105 duration-200 shadow">
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function ExploreProjects() {
//   const [filters, setFilters] = useState({
//     language: [],
//     license: [],
//     price: [],
//   });
//   const [applied, setApplied] = useState(false);

//   const handleApply = () => setApplied(true);

//   const filteredProjects = applied ? filterProjects(demoProjects, filters) : demoProjects;

//   return (
//     <>
//       <Navbar />
//       <div className="mt-[94px] px-2 py-8 bg-gradient-to-r from-blue-50 via-white to-pink-50 min-h-screen">
//         <h2 className="text-3xl font-bold mb-8 text-center">Explore Projects</h2>
//         <div className="flex gap-6 max-w-7xl mx-auto">
//           {/* Left Sidebar */}
//           <FilterSidebar filters={filters} setFilters={setFilters} onApply={handleApply} />

//           {/* Main Content */}
//           <main className="flex-1">
//             <div className="flex flex-col gap-4">
//               {filteredProjects.length === 0 ? (
//                 <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold">
//                   No projects found. Try different filters.
//                 </div>
//               ) : (
//                 filteredProjects.map(project => (
//                   <ProjectCard key={project.id} project={project} />
//                 ))
//               )}
//             </div>
//           </main>

//           {/* Right Sidebar */}
//           <aside className="hidden xl:block w-64 bg-white shadow rounded-xl p-6 h-fit self-start">
//             <h3 className="text-lg font-semibold mb-4">Trending Projects</h3>
//             <ul>
//               {trendingProjects.map(tp => (
//                 <li key={tp.id} className="flex items-center mb-4">
//                   <img src={tp.image} alt={tp.title} className="w-12 h-12 rounded object-cover mr-3" />
//                   <span className="font-medium">{tp.title}</span>
//                 </li>
//               ))}
//             </ul>
//             <div className="mt-6">
//               <h4 className="text-md font-semibold mb-2">Tips</h4>
//               <ul className="text-xs text-gray-600 list-disc ml-4 space-y-1">
//                 <li>Use filters to find projects faster.</li>
//                 <li>Check license before purchase.</li>
//                 <li>Contact sellers for support.</li>
//               </ul>
//             </div>
//           </aside>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }


//Final code before responsive 
 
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

// function filterTools(tools, filters, search) {
//   return tools.filter((tool) => {
//     if (filters.category.length && !filters.category.includes(tool.category)) return false;
//     if (filters.price.length) {
//       if (filters.price.includes("free") && tool.isFree) return true;
//       if (filters.price.includes("paid") && !tool.isFree) return true;
//       return false;
//     }
//     if (filters.rating.length && !filters.rating.includes(tool.rating)) return false;
//     if (search && !tool.name.toLowerCase().includes(search.toLowerCase())) return false;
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
//   <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-[200px] flex flex-col md:flex-row">
//     {/* Image */}
//     <div className="h-32 md:h-auto flex-shrink-0 relative w-1/3">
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
//     <div className="flex-1 p-6 flex flex-col gap-2 justify-between">
//       <div>
//         <h3 className="font-bold text-xl text-blue-900 truncate">{tool.name}</h3>
//         <p className="text-gray-600 text-sm mt-1">{tool.description}</p>
//         <p className="text-sm text-gray-700 mt-2">Version: {tool.version}</p>
//         <p className="text-sm text-gray-700">Platforms: {tool.fileTypes.join(", ")}</p>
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
//     <div className="flex flex-col justify-between items-end p-6 bg-blue-50 border-t md:border-t-0 md:border-l border-blue-100">
//       <span className={`font-bold text-lg ${tool.isFree ? "text-green-600" : "text-blue-700"}`}>
//         {tool.price}
//       </span>
//       <span className="text-xs text-gray-500 mt-1">({tool.downloads} downloads)</span>
//       <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
//         <span className="flex gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${i < tool.rating ? "text-yellow-400" : "text-gray-300"}`}
//               fill="currentColor"
//             />
//           ))}
//         </span>
//       </div>
//       <p className="text-xs text-gray-400 mt-1">Updated: {tool.lastUpdated}</p>
//       <div className="flex gap-2 mt-4">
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
//       <div className="min-h-screen mt-[85px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
//         <h2 className="text-center text-4xl font-bold mb-10 text-[#0e3558]">Developer Tools Marketplace</h2>
        
//         <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2 border border-gray-200">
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
        
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           <FilterSidebar filters={filters} setFilters={setFilters} />
          
//           <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
//             {paginatedTools.length === 0 ? (
//               <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
//                 No tools found. Try different filters.
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 gap-7">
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
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import "animate.css";
import { ShoppingCart, Star, Search, ChevronDown, ChevronUp, Download, Code, Cpu, Database, Server, Smartphone } from "lucide-react";

// --- Data ---
const tools = [
  {
    id: 1,
    name: "Code Optimizer Pro",
    description: "Advanced code optimization tool with AI-powered suggestions for performance improvements.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg",
    category: "Development",
    isFree: false,
    rating: 5,
    downloads: 1120,
    tags: ["AI", "optimization", "performance"],
    version: "2.3.1",
    fileTypes: ["Windows", "Mac", "Linux"],
    lastUpdated: "15th June 2025"
  },
  {
    id: 2,
    name: "Database Visualizer",
    description: "Visualize and manage your database schemas with intuitive diagrams and query tools.",
    price: "$29.99",
    image: "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg",
    category: "Database",
    isFree: false,
    rating: 4,
    downloads: 880,
    tags: ["SQL", "NoSQL", "visualization"],
    version: "1.8.4",
    fileTypes: ["Windows", "Mac"],
    lastUpdated: "10th June 2025"
  },
  {
    id: 3,
    name: "API Tester",
    description: "Complete REST API testing solution with automated testing and documentation generation.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg",
    category: "Development",
    isFree: true,
    rating: 4,
    downloads: 2300,
    tags: ["REST", "testing", "documentation"],
    version: "3.0.2",
    fileTypes: ["Cross-platform"],
    lastUpdated: "20th June 2025"
  },
  {
    id: 4,
    name: "Server Monitor",
    description: "Real-time server monitoring with alerts and performance analytics dashboard.",
    price: "$79.99",
    image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
    category: "DevOps",
    isFree: false,
    rating: 5,
    downloads: 560,
    tags: ["monitoring", "analytics", "alerts"],
    version: "4.1.0",
    fileTypes: ["Linux", "Windows Server"],
    lastUpdated: "18th June 2025"
  },
  {
    id: 5,
    name: "Mobile Debugger",
    description: "Comprehensive debugging tool for iOS and Android applications with real-time logs.",
    price: "$39.99",
    image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg",
    category: "Mobile",
    isFree: false,
    rating: 4,
    downloads: 770,
    tags: ["iOS", "Android", "debugging"],
    version: "2.5.3",
    fileTypes: ["Mac", "Windows"],
    lastUpdated: "12th June 2025"
  },
  {
    id: 6,
    name: "Cloud Migrator",
    description: "Automated tool for migrating applications between cloud providers with minimal downtime.",
    price: "$149.99",
    image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg",
    category: "DevOps",
    isFree: false,
    rating: 5,
    downloads: 340,
    tags: ["AWS", "Azure", "GCP"],
    version: "1.2.0",
    fileTypes: ["Cross-platform"],
    lastUpdated: "5th June 2025"
  },
  {
    id: 7,
    name: "UI Prototyper",
    description: "Rapid prototyping tool for creating interactive UI mockups with drag-and-drop components.",
    price: "$59.99",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
    category: "Design",
    isFree: false,
    rating: 4,
    downloads: 650,
    tags: ["prototyping", "UI", "design"],
    version: "3.7.1",
    fileTypes: ["Windows", "Mac"],
    lastUpdated: "14th June 2025"
  },
  {
    id: 8,
    name: "Code Security Scanner",
    description: "Automated security vulnerability scanner for your codebase with detailed reports.",
    price: "$89.99",
    image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg",
    category: "Security",
    isFree: false,
    rating: 5,
    downloads: 980,
    tags: ["security", "vulnerability", "scanning"],
    version: "2.0.4",
    fileTypes: ["Cross-platform"],
    lastUpdated: "19th June 2025"
  },
  {
    id: 9,
    name: "Data Analyzer",
    description: "Powerful data analysis tool with machine learning capabilities and visualization.",
    price: "$0.00",
    image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
    category: "Data Science",
    isFree: true,
    rating: 4,
    downloads: 1800,
    tags: ["analysis", "ML", "visualization"],
    version: "1.9.2",
    fileTypes: ["Windows", "Mac", "Linux"],
    lastUpdated: "17th June 2025"
  },
  {
    id: 10,
    name: "Network Simulator",
    description: "Virtual network environment for testing and simulating complex network configurations.",
    price: "$129.99",
    image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
    category: "Networking",
    isFree: false,
    rating: 5,
    downloads: 420,
    tags: ["networking", "simulation", "testing"],
    version: "3.2.1",
    fileTypes: ["Windows", "Linux"],
    lastUpdated: "11th June 2025"
  },
  {
    id: 11,
    name: "Mobile Performance Toolkit",
    description: "All-in-one solution for analyzing and optimizing mobile app performance.",
    price: "$69.99",
    image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg",
    category: "Mobile",
    isFree: false,
    rating: 5,
    downloads: 720,
    tags: ["mobile", "performance", "optimization"],
    version: "2.1.5",
    fileTypes: ["Mac", "Windows"],
    lastUpdated: "13th June 2025"
  },
  {
    id: 12,
    name: "CI/CD Automator",
    description: "Automate your continuous integration and deployment pipelines with this powerful tool.",
    price: "$99.99",
    image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
    category: "DevOps",
    isFree: false,
    rating: 5,
    downloads: 1200,
    tags: ["CI/CD", "automation", "pipeline"],
    version: "4.0.0",
    fileTypes: ["Cross-platform"],
    lastUpdated: "21st June 2025"
  }
];

const categories = [
  { name: "Development", icon: <Code className="w-4 h-4" />, count: 5 },
  { name: "Database", icon: <Database className="w-4 h-4" />, count: 4 },
  { name: "DevOps", icon: <Server className="w-4 h-4" />, count: 3 },
  { name: "Mobile", icon: <Smartphone className="w-4 h-4" />, count: 5 },
  { name: "Security", icon: <Cpu className="w-4 h-4" />, count: 2 },
  { name: "Design", count: 3 },
  { name: "Data Science", count: 2 },
  { name: "Networking", count: 1 }
];

const priceOptions = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" }
];

const ratingOptions = [5, 4, 3, 2, 1];

// Filter function
function filterTools(tools, filters, search) {
  return tools.filter((tool) => {
    // Category filter
    if (filters.category.length > 0 && !filters.category.includes(tool.category)) {
      return false;
    }
    
    // Price filter
    if (filters.price.length > 0) {
      if (filters.price.includes("free") && !tool.isFree) return false;
      if (filters.price.includes("paid") && tool.isFree) return false;
    }
    
    // Rating filter
    if (filters.rating.length > 0 && !filters.rating.includes(tool.rating)) {
      return false;
    }
    
    // Search filter
    if (search && !tool.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    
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
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.category.includes(cat.name)}
                  onChange={() => handleCheckbox("category", cat.name)}
                  className="accent-[#086097]"
                />
                <span className="text-gray-700 ml-2 flex items-center gap-2">
                  {cat.icon && cat.icon}
                  {cat.name}
                </span>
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

const ToolCard = ({ tool }) => (
  <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:-translate-y-1 h-auto md:h-[200px] flex flex-col md:flex-row">
    {/* Image */}
    <div className="h-48 md:h-full flex-shrink-0 md:w-1/3">
      <img
        src={tool.image}
        alt={tool.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      {/* Category badge */}
      <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow shadow-blue-300">
        {tool.category}
      </span>
    </div>
    
    {/* Card Content */}
    <div className="flex-1 p-4 md:p-6 flex flex-col gap-2 justify-between">
      <div>
        <h3 className="font-bold text-lg md:text-xl text-blue-900 truncate">{tool.name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{tool.description}</p>
        <p className="text-xs md:text-sm text-gray-700 mt-2">Version: {tool.version}</p>
        <p className="text-xs md:text-sm text-gray-700">Platforms: {tool.fileTypes.join(", ")}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {tool.tags.map((tag, idx) => (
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
        <span className={`font-bold text-md md:text-lg ${tool.isFree ? "text-green-600" : "text-blue-700"}`}>
          {tool.price}
        </span>
        <span className="text-xs text-gray-500 mt-1">({tool.downloads} downloads)</span>
        <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < tool.rating ? "text-yellow-400" : "text-gray-300"}`}
                fill="currentColor"
              />
            ))}
          </span>
        </div>
        <p className="text-xs text-gray-400 mt-1">Updated: {tool.lastUpdated}</p>
      </div>
      <div className="flex gap-2 mt-2 md:mt-4">
        <Download size={20} className="text-blue-600 cursor-pointer hover:text-blue-800" />
        <ShoppingCart size={20} className="text-blue-600 cursor-pointer hover:text-blue-800" />
        <button className="bg-[#087096] text-white rounded-full px-4 py-1 text-sm font-semibold hover:bg-blue-700 transition">
          Live Demo
        </button>
      </div>
    </div>
  </div>
);

const ToolsPage = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    rating: [],
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const filteredTools = filterTools(tools, filters, search);
  
  const sortedTools = [...filteredTools].sort((a, b) => {
    if (sort === "price_low") return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
    if (sort === "price_high") return parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1));
    if (sort === "downloads") return b.downloads - a.downloads;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });
  
  const perPage = 10;
  const totalPages = Math.ceil(sortedTools.length / perPage);
  const paginatedTools = sortedTools.slice((page - 1) * perPage, page * perPage);
  
  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[160px] sm:mt-[160px] bg-[#f5f7fa] py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-bold mb-6 sm:mb-10 text-[#0e3558]">Developer Tools Marketplace</h2>
        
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
              placeholder="Search tools..."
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
              <option value="downloads">Most Popular</option>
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
            {paginatedTools.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 font-semibold animate__animated animate__fadeIn">
                No tools found. Try different filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5">
                  {paginatedTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
                
                {/* Pagination */}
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

export default ToolsPage;
