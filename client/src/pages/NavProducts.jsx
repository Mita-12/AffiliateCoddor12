// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "animate.css";

// const products = [
//  { name: "PHP", id: "php" },
//   { name: "React", id: "react" },
//   { name: "Angular", id: "angular" },
//   { name: "JavaScript", id: "javascript" },
//   { name: "Express", id: "express" },
//   { name: "PHP", id: "php" },
//   { name: "React", id: "react" },
//   { name: "Angular", id: "angular" },
//   { name: "React", id: "php" },
//   { name: "php", id: "react" },
//   { name: "JavaScript", id: "javascript" },
//   { name: "Express", id: "express" },
//   { name: "React", id: "react" },
//    { name: "PHP", id: "php" },
//   { name: "React", id: "react" },
//   { name: "Angular", id: "angular" },
//   { name: "JavaScript", id: "javascript" }
// ];

// const NavProducts = () => {

//   const navigate = useNavigate();

//   const handleProductClick = (id) => {
//     navigate(`/${id}`);
//   };

//   return (
//     <div className="w-[100%] px-1 sm:px-6 py-1">
//       {/* mobile screen */}
//       <div className="w-full block sm:hidden">
//         <div className="grid  grid-cols-3 ">
//           {products.slice(0, 12).map((item, index) => (
//             <button
//               key={index}
//               onClick={() => handleProductClick(item.id)}
//               className={`text-xs  px-1 py-1
//                 text-stone-700 font-medium
//                 ${index === 0 ? "italic" : ""}
//               `}
//             >
//               {item.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Desktop  */}
//       <div className="hidden sm:flex justify-between  gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
//         {products.map((item, index) => (
//           <button
//             key={index}
//             onClick={() => handleProductClick(item.id)}
//             className={`text-[12px]  text-stone-700
//               ${index === 0 ? "animate-pulse" : ""}
//             `}
//           >
//             {item.name}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default NavProducts;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "animate.css";

const products = [
  { name: "PHP", id: "php" },
  { name: "React", id: "react" },
  { name: "Angular", id: "angular" },
  { name: "JavaScript", id: "javascript" },
  { name: "Express", id: "express" },
  { name: "PHP", id: "php" },
  { name: "React", id: "react" },
  { name: "Angular", id: "angular" },
  { name: "React", id: "php" },
  { name: "php", id: "react" },
  { name: "JavaScript", id: "javascript" },
  { name: "Express", id: "express" },
  { name: "React", id: "react" },
  { name: "PHP", id: "php" },
  { name: "React", id: "react" },
  { name: "Angular", id: "angular" },
  { name: "JavaScript", id: "javascript" },
];

const NavProducts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const visibleItems = 3; // Number of items to show at once
  const totalSlides = Math.ceil(products.length / visibleItems);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  const handleProductClick = (id) => {
    navigate(`/${id}`);
  };

  // Calculate which items to show
  const startIndex = currentSlide * visibleItems;
  const visibleProducts = products.slice(startIndex, startIndex + visibleItems);

  return (
    <div className="w-full px-1 sm:px-6 py-1">
      {/* Mobile screen - auto-scrolling carousel */}
      <div className="w-full block sm:hidden">
        <div className="relative overflow-hidden">
          <div className="flex  justify-center space-x-4">
            {visibleProducts.map((item, index) => (
              
              <button
                key={`${item.id}-${index}`}
                onClick={() => handleProductClick(item.id)}
                className={`
                  text-[16px] px-4 py-2 rounded-md
                  text-stone-700 
                 hover:bg-gray-200
                
                  min-w-[20%] font-bold
                  ${index === 0 ? "" : ""}
                `}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop - horizontal scroll */}
      <div className="hidden sm:flex justify-between  gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {products.map((item, index) => (
          <button
            key={index}
            onClick={() => handleProductClick(item.id)}
            className={`text-[12px]  text-stone-700 
             ${index === 0 ? "" : ""}
             `}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavProducts;
