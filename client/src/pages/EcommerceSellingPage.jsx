import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from './Navbar';
import Footer from './Footer';

// Product data
const products = [
  {
    id: 1,
    name: "Premium Smart Watch",
    description: "Track your fitness, receive notifications, and stay connected.",
    price: "$129.99",
    image: "https://images.pexels.com/photos437037/pexels-photo-437037.jpeg",
    featured: true,
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    description: "Crystal clear sound, noise cancellation, and all-day battery.",
    price: "$79.99",
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
    featured: false,
  },
  {
    id: 3,
    name: "Laptop Backpack",
    description: "Sleek design, padded compartments, and water-resistant.",
    price: "$59.99",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg",
    featured: false,
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    description: "Portable, powerful sound, and 12-hour battery life.",
    price: "$49.99",
    image: "https://images.pexels.com/photos/373883/pexels-photo-373883.jpeg",
    featured: false,
  },
];

// Banner data
const banners = [
  {
    id: 1,
    title: "Summer Sale!",
    subtitle: "Up to 30% off all products. Limited time only.",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
  },
  {
    id: 2,
    title: "Free Shipping",
    subtitle: "On all orders over $50. Shop now!",
    image: "https://images.pexels.com/photos/574070/pexels-photo-574070.jpeg",
  },
];

const EcommerceSellingPage = () => {
  const navigate = useNavigate();
  const buyProduct = (id) => {
    navigate(`/buy/${id}`);
  };

  return (
    <div className="bg-gray-50 mt-[140px] min-h-screen">
      <Navbar />
      {/* Banner Carousel */}
      <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8">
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

      {/* Products Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Featured Products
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
                  loading="lazy"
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
                    className="bg-[#087096] hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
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

export default EcommerceSellingPage;
