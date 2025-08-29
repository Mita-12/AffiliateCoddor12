import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Filter } from "lucide-react";

// Dummy data
const freelancers = [
  {
    id: 1,
    name: "Aisha Kapoor",
    title: "Full Stack Developer",
    skills: ["React", "Node.js", "MongoDB"],
    rating: 4.9,
    price: "$25/hr",
    location: "Delhi, India",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "James Miller",
    title: "Frontend Developer",
    skills: ["Vue.js", "Tailwind", "Figma"],
    rating: 4.7,
    price: "$30/hr",
    location: "Austin, USA",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: 3,
    name: "Sara Ahmed",
    title: "Mobile App Developer",
    skills: ["Flutter", "Firebase", "UI/UX"],
    rating: 5.0,
    price: "$35/hr",
    location: "Dubai, UAE",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 4,
    name: "Victor Chen",
    title: "Backend Developer",
    skills: ["Django", "PostgreSQL", "AWS"],
    rating: 4.8,
    price: "$28/hr",
    location: "Singapore",
    image: "https://randomuser.me/api/portraits/men/38.jpg",
  },
  {
    id: 5,
    name: "Lina Park",
    title: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "Sketch"],
    rating: 4.6,
    price: "$22/hr",
    location: "Seoul, South Korea",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 6,
    name: "Carlos Rivera",
    title: "DevOps Engineer",
    skills: ["Docker", "Kubernetes", "Azure"],
    rating: 4.9,
    price: "$40/hr",
    location: "Mexico City, Mexico",
    image: "https://randomuser.me/api/portraits/men/35.jpg",
  },
];

// Card Component
const FreelancerCard = ({ dev }) => (
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all p-4 flex flex-col items-center text-center">
    <img
      src={dev.image}
      alt={dev.name}
      className="w-24 h-24 rounded-full object-cover mb-4"
    />
    <h3 className="text-lg font-semibold text-gray-800">{dev.name}</h3>
    <p className="text-sm text-gray-500">{dev.title}</p>
    <div className="text-xs text-gray-400 mb-2">{dev.location}</div>
    <div className="flex flex-wrap gap-1 justify-center text-xs text-blue-600 font-medium mb-2">
      {dev.skills.map((skill, idx) => (
        <span key={idx} className="bg-blue-50 px-2 py-1 rounded-full">{skill}</span>
      ))}
    </div>
    <div className="text-sm text-yellow-500">⭐ {dev.rating} / 5</div>
    <div className="text-sm font-medium text-gray-700 mt-1">{dev.price}</div>
    <button className="mt-4 w-full bg-[#087096] text-white py-2 rounded hover:bg-blue-700 transition text-sm font-medium">
      Contact Developer
    </button>
  </div>
);

// Filter Sidebar
const FilterSidebar = ({ onClose }) => (
  <aside className="bg-white rounded-xl shadow p-6 w-full sm:max-w-xs lg:w-64">
    <div className="flex justify-between items-center mb-4 lg:hidden">
      <h3 className="text-lg font-semibold">Filters</h3>
      <button onClick={onClose} className="text-sm text-blue-600">Close</button>
    </div>
    <div className="mb-4">
      <label className="block text-gray-700 mb-1">Skill</label>
      <select className="w-full border rounded p-2">
        <option>All</option>
        <option>React</option>
        <option>Vue</option>
        <option>Flutter</option>
        <option>Django</option>
      </select>
    </div>
    <div className="mb-4">
      <label className="block text-gray-700 mb-1">Price</label>
      <select className="w-full border rounded p-2">
        <option>All</option>
        <option>Under $20/hr</option>
        <option>$20-$30/hr</option>
        <option>$30/hr & Above</option>
      </select>
    </div>
    <div className="mb-4">
      <label className="block text-gray-700 mb-1">Rating</label>
      <select className="w-full border rounded p-2">
        <option>All</option>
        <option>5 Stars</option>
        <option>4 Stars & up</option>
      </select>
    </div>
    <button className="mt-4 w-full bg-[#087096] text-white py-2 rounded hover:bg-blue-700 transition">
      Apply Filters
    </button>
  </aside>
);

// Main Page
export default function FindFreelanceDevelopers() {
  const [developerList] = useState(freelancers);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <>
      <Navbar />
      <div className="mt-[160px] sm:mt-[80px] px-4 py-10 bg-gradient-to-tr from-white via-blue-50 to-pink-50 min-h-screen">
        <h2 className="text-3xl font-bold text-center mb-6">Find Freelance Developers</h2>

        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden flex justify-end max-w-7xl mx-auto mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 border border-blue-500 text-blue-600 px-4 py-2 rounded shadow-sm"
          >
            <Filter className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
          {/* Filters */}
          {showFilters && (
            <div className="block lg:hidden">
              <FilterSidebar onClose={() => setShowFilters(false)} />
            </div>
          )}
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          {/* Developer Grid */}
          <main className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 flex-1">
            {developerList.map((dev) => (
              <FreelancerCard key={dev.id} dev={dev} />
            ))}
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
}
