import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';

// Game data
const games = [
  {
    id: 1,
    name: "Space Invaders JS",
    description: "Classic arcade game reimagined in JavaScript.",
    price: "$14.99",
    image: "https://images.pexels.com/photos/210585/pexels-photo-210585.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: true,
  },
  {
    id: 2,
    name: "Snake Game",
    description: "Retro snake game built with vanilla JavaScript.",
    price: "$9.99",
    image: "https://images.pexels.com/photos/735911/pexels-photo-735911.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
  {
    id: 3,
    name: "Memory Match",
    description: "Test your memory with this fun card-matching game.",
    price: "$7.99",
    image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
  {
    id: 4,
    name: "Platform Jumper",
    description: "Jump, dash, and collect coins in this 2D platformer.",
    price: "$12.99",
    image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false,
  },
];

// Banner data
const banners = [
  {
    id: 1,
    title: "Game Launch Sale!",
    subtitle: "All games 20% off for a limited time.",
    image: "https://images.pexels.com/photos/316095/pexels-photo-316095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 2,
    title: "Buy 2, Get 1 Free",
    subtitle: "Mix and match any games in your cart.",
    image: "https://images.pexels.com/photos/3561339/pexels-photo-3561339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
];

const GameSellingPage = () => {
  const navigate = useNavigate();
  const buyGame = (id) => {
    navigate(`/buy/${id}`);
  };

  return (
    <div className=" mt-[140px]  min-h-screen text-white">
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
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4 text-center text-white">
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

      {/* Games Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          JavaScript Games Collection
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-40">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                {game.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full text-gray-900">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
                  {game.name}
                </h3>
                <p className="text-gray-300 text-sm mb-3">
                  {game.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">{game.price}</span>
                  <button
                    onClick={() => buyGame(game.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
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

export default GameSellingPage;
