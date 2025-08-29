import React from "react";
import HelpDeskButton from "./HelpDesk";
import 'animate.css';
import HelpDesk from "./HelpDesk";

export default function HeroSectionNew() {
  return (
    <>
    <div className="mt-[80px] bg-gradient-to-b from-white to-[#f0f2ff] flex flex-col rounded-2xl overflow-hidden sm:mt-[80px] md:mt-[60px]">
      {/* Main Section */}
      <div className="flex flex-col lg:flex-row justify-between items-center px-8 lg:px-24 py-16 gap-12">
        
        {/* Left Text and Input */}
        <div className="flex-1 max-w-xl space-y-6 animate-fade-up opacity-0">
         <h1 className="text-xl md:text-3xl font-bold text-neutral-800 leading-tight">
Tailored Design Solutions That Amplify 
  <span className="text-green-300 italic"> Your Brand Identity</span>
</h1>
<h2 className="text-2xl text-fuchsia-950">Sourcecode buy & Sell - <span className="text-emerald-500  animate__flipInY"> Freelancing Marketplace</span> </h2>
<p className="mt-4 text-sm font-serif text-neutral-600 max-w-2xl">
  Discover handcrafted, fully customizable templates built for creators, agencies, and startups. 
  Elevate your brand with sleek design, seamless performance, and modern aesthetics — all in one place.
</p>

          {/* Search Box */}
          <div className="flex border border-gray-300 rounded-full overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Type the domain you want"
              className="flex-1 px-6 py-3 focus:outline-none text-sm"
            />
            <button className="bg-[#087096] hover:bg-blue-700 transition text-white px-6 py-3 text-sm font-medium">
              Search
            </button>
          </div>

          <p className="text-xs text-gray-500">
            Enjoy templates  with select website plans.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 animate-fade-up opacity-0 delay-200">
          <img
            src="https://assets.market-storefront.envato-static.com/storefront/assets/home/themeforest/hero-image--popular-items-2963d5759f434e6691a0bb5363bf2d1707c8885ab10b6dba3b0648f8c5f94da5.webp"
            alt="Domain Example"
            className="rounded-3xl hover:scale-102 w-full"
          />
        </div>
      </div>

      {/* Embedded animation styles */}
      <style>{`
        @keyframes fade-up {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>

    <div className="fixed bottom-4 right-4 z-50">
  <HelpDesk />
</div>
   </>
  );
}
