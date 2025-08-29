import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from '../pages/Navbar'
import Footer from '../pages/Footer'

const products = [
  {
    id: 1,
    name: "Ecommerce App",
    description: "Complete React Native ecommerce solution with cart and checkout.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
  {
    id: 2,
    name: "Social Network",
    description: "React Native social networking app with chat and profiles.",
    price: "$39.99",
    image: "https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
  {
    id: 3,
    name: "Fitness Tracker",
    description: "Track workouts and progress with this React Native fitness app.",
    price: "$34.99",
    image: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
  {
    id: 4,
    name: "Food Delivery",
    description: "Food ordering and delivery app built with React Native.",
    price: "$44.99",
    image: "https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
];

const banners = [
  {
    id: 1,
    title: "React Native Scripts Sale!",
    subtitle: "Get 20% off all React Native templates this week.",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 2,
    title: "Premium Support Included",
    subtitle: "All purchases include 6 months of premium support.",
    image: "https://images.pexels.com/photos/574070/pexels-photo-574070.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const ReactNativeSellingPage = () => {
  const navigate = useNavigate();

  const buyProduct = () => {
    navigate(`/buy`);
  };

  return (
    <div className="bg-gray-50 mt-[140px] min-h-screen">
      {/* Banner Carousel */}
      <Navbar />
      <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8">
        <div className="flex w-full h-48 md:h-64">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="w-full flex-shrink-0 relative group"
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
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

      {/* Products Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          React Native Scripts & Templates
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-40">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {product.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-700 text-sm mb-3">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">{product.price}</span>
                  <button
                    onClick={() => buyProduct(product.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md"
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

export default ReactNativeSellingPage;

