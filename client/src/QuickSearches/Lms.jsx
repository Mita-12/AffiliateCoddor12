import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";

// Example LMS templates data
const lmsTemplates = [
  {
    id: 1,
    name: "EduPro LMS",
    description: "Full-featured React LMS template with courses, quizzes, and analytics.",
    price: "$159",
    image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
    featured: true,
  },
  {
    id: 2,
    name: "CourseMaster",
    description: "Modern, mobile-friendly LMS for online schools and academies.",
    price: "$99",
    image: "https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg",
    featured: false,
  },
  {
    id: 3,
    name: "Skillify",
    description: "Easy-to-customize LMS template for instructors and small teams.",
    price: "$79",
    image: "https://images.pexels.com/photos/256520/pexels-photo-256520.jpeg",
    featured: false,
  },
  {
    id: 4,
    name: "NextLearn",
    description: "Next.js & React LMS with live classes, assignments, and certificates.",
    price: "$129",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    featured: false,
  },
];

// Banner data
const banners = [
  {
    id: 1,
    title: "Build Your Online Academy",
    subtitle: "Premium LMS templates for schools, tutors, and businesses.",
    image: "https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg",
  },
  {
    id: 2,
    title: "Sell Your LMS Template",
    subtitle: "Join our marketplace and reach educators worldwide.",
    image: "https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg",
  },
];

const Lms = () => {
  const navigate = useNavigate();

  const buyTemplate = (id) => {
    navigate(`/buy/${id}`);
  };

  const sellTemplate = () => {
    navigate("/sell");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      {/* Banner Carousel */}
      <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8 mt-[80px]">
        <div className="flex w-full h-48 md:h-64 overflow-x-auto snap-x snap-mandatory">
          {banners.map((banner) => (
            <div key={banner.id} className="w-full flex-shrink-0 snap-start relative group">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 text-center text-white">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
                  {banner.title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg group-hover:text-yellow-200 transition-colors">
                  {banner.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sell CTA */}
      <div className="container mx-auto px-4 flex justify-center mb-8">
        <button
          onClick={sellTemplate}
          className="bg-[#087096] hover:bg-[#065a7a] text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 text-lg"
        >
          Sell Your Course Template
        </button>
      </div>

      {/* Templates Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Featured LMS Templates
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {lmsTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-40">
                <img
                  src={template.image}
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                {template.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">
                  {template.name}
                </h3>
                <p className="text-gray-700 text-sm mb-3">
                  {template.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">{template.price}</span>
                  <button
                    onClick={() => buyTemplate(template.id)}
                    className="bg-[#087096]  hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    Live Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Lms;
