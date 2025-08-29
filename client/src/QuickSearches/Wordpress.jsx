import React from "react";
import { useNavigate } from "react-router-dom";
import SharedNavbar from "../pages/SharedNavbar";
import Footer from "../pages/Footer";
import Navbar from "../pages/Navbar";
import 'animate.css';

const templates = [
  {
    id: 1,
    name: "Ecommerce HTML Template",
    description: "A fully responsive ecommerce template with cart and checkout.",
    price: "$29.99",
    image: "https://images.pexels.com/photos/943096/pexels-photo-943096.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    name: "Portfolio HTML Template",
    description: "Modern portfolio template with project showcase.",
    price: "$19.99",
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    name: "Blog SCRIPT Template",
    description: "Clean blog template with comment system and categories.",
    price: "$24.99",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    name: "Admin Dashboard SCRIPT Template",
    description: "Admin panel with user management and analytics.",
    price: "$39.99",
    image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 5,
    name: "Landing Page SCRIPT",
    description: "Conversion-focused landing page template.",
    price: "$14.99",
    image: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 6,
    name: "Restaurant SCRIPT",
    description: "Menu, reservation and gallery template for restaurants.",
    price: "$22.99",
    image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  // Add more templates as needed
];

const TemplateCard = ({ template, onClickDetails }) => (
  <div className="group flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-full">
    {template?.image ? (
      <img
        src={template.image}
        alt={template?.name || "Template"}
        className="w-full h-48 object-cover"
      />
    ) : (
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">No Image</span>
      </div>
    )}
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="font-bold text-xl mb-2 group-hover:text-blue-600 transition-colors duration-300">
        {template?.name || "Template"}
      </h3>
      <p className="text-gray-700 text-base mb-4 flex-grow">
        {template?.description || "No description available"}
      </p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-lg">{template?.price || "$0.00"}</span>
        <div className="flex gap-2">
          <button
            onClick={onClickDetails}
            className="bg-sky-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300 hover:bg-sky-800 hover:shadow-md"
          >
             Live Preview
          </button>
          {/* <button
            onClick={onClickBuy}
            className="bg-emerald-500 text-white font-bold py-2 px-4 rounded transition-colors duration-300 hover:bg-emerald-700 hover:shadow-md"
          >
            Buy Now
          </button> */}
        </div>
      </div>
    </div>
  </div>
);

const  Wordpress = () => {
  const navigate = useNavigate();

  const handleDetails = (id) => {
    // Replace with your actual details navigation logic
    navigate(`/template/${id}`);
  };

  const handleBuy = (id) => {
    // Replace with your actual buy navigation logic
    navigate("/buy", { state: { templateId: id } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      <div className="mt-[85px] py-12 px-4 sm:px-6 lg:px-8 flex-grow">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 animate__animated  animate__lightSpeedInLeft ">
          EXPLORE  POPULAR WORDPRESS CODES
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onClickDetails={() => handleDetails(template.id)}
                onClickBuy={() => handleBuy(template.id)}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Wordpress;
