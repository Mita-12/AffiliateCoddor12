import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";

// Example crypto tools templates data
const cryptoToolsTemplates = [
  {
    id: 1,
    name: "CryptoDash Pro",
    description: "Advanced React dashboard for tracking crypto portfolios and real-time prices.",
    price: "$139",
    image: "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg",
    featured: true,
  },
  {
    id: 2,
    name: "CoinTradeX",
    description: "Modern crypto exchange UI for trading, charts, and analytics.",
    price: "$119",
    image: "https://images.pexels.com/photos/677077/pexels-photo-677077.jpeg",
    featured: false,
  },
  {
    id: 3,
    name: "NFT Minting Portal",
    description: "React template for NFT minting, wallet integration, and collection management.",
    price: "$99",
    image: "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg",
    featured: false,
  },
  {
    id: 4,
    name: "Crypto Wallet UI",
    description: "Secure and responsive wallet UI for managing multiple cryptocurrencies.",
    price: "$109",
    image: "https://images.pexels.com/photos/315788/pexels-photo-315788.jpeg",
    featured: false,
  },
];

// Banner data
const banners = [
  {
    id: 1,
    title: "Build Your Crypto Platform",
    subtitle: "Premium React templates for trading, wallets, and NFT tools.",
    image: "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg",
  },
  {
    id: 2,
    title: "Sell Your Crypto Tool Template",
    subtitle: "Join our marketplace and reach blockchain innovators worldwide.",
    image: "https://images.pexels.com/photos/315788/pexels-photo-315788.jpeg",
  },
];

const CryptoTools = () => {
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
          Sell Your Crypto Tool Template
        </button>
      </div>

      {/* Templates Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Featured Crypto Tools Templates
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cryptoToolsTemplates.map((template) => (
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
                    className="bg-[#087096] hover:bg-blue-700 cursor-pointer
                     text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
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

export default CryptoTools;
