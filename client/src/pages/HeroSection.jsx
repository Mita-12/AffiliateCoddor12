import React from "react";
import { Button } from "@/components/ui/button";
import PopupAd from "./Popupad.jsx";

// AdComponent with image
const AdComponent = ({ side, imageUrl }) => (
  <div
    className={`hidden md:flex flex-col items-center justify-center ${
      side === "left" ? "pr-3" : "pl-3"
    }`}
  >
    <div className="bg-blue-100 border border-blue-300 rounded-lg p-1 w-full h-100 flex items-center justify-center overflow-hidden">
      <img
        src={imageUrl}
        alt={`${side} ad`}
        className="w-full h-full object-cover"
      />
    </div>
  </div>
);

const HeroSection = () => {
  // Sample ad image URLs (replace with your own)
  const leftAdImage =
    "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";
  const rightAdImage =
    "https://images.pexels.com/photos/574070/pexels-photo-574070.jpeg?auto=compress&cs=tinysrgb&w=600";

  return (
    <section className="bg-gray-100 py-6 mt-[138px]">
      <PopupAd />
      <div className="container mx-auto px-4 text-center">
        {/* Headline */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Professional Themes & Website Templates for any project
        </h1>

        {/* Description */}
        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex, ratione.
          Voluptatibus sint quo adipisci asperiores obcaecati! Mollitia
          doloribus adipisci itaque.
        </p>

        {/* Search Input + Button */}
        <div className="rounded-2xl mt-4 flex flex-col sm:flex-row justify-center items-center gap-2">
          <div className="relative w-full rounded-2xl sm:w-80">
            <input
              type="text"
              placeholder="e.g. responsive templates"
              className="pl-4 rounded-2xl pr-24 h-12 border border-gray-300 bg-white  w-full"
            />
            <button
              type="button"
              className="absolute rounded-2xl cursor-pointer right-2 top-1/2 transform -translate-y-1/2 h-10 w-20 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white "
            >
              Search
            </button>
          </div>
        </div>

        {/* Responsive Image with Ads */}
        <div className="mt-6 flex flex-col md:flex-row items-center justify-center">
          <AdComponent className="w-full" side="left" imageUrl={leftAdImage} />
          <img
            src="https://as1.ftcdn.net/v2/jpg/02/91/54/72/1000_F_291547260_kDZRT9iZ8q9ysunXIBOpoEsR9V5ZpyYP.jpg"
            className="
    w-[60%] max-w-full h-80 rounded-xl
    md:max-w-[calc(100%-16rem)]
    transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-2xl  
  "
          />

          <AdComponent side="right" imageUrl={rightAdImage} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
