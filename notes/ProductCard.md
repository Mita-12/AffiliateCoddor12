// import React from "react";
// import { ShoppingCart } from "lucide-react";
// const themes = [
//   {
//     title: "AgenRiver – Creative Digital Agency WordPress Theme",
//     author: "by themexriver in Creative",
//     price: "$29",
//     sales: "72 Sales",
//     image:
//       "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?auto=compress&cs=tinysrgb&w=600",
//     rating: 3,
//   },
//   {
//     title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
//     author: "by NAAPO in Portfolio",
//     price: "$59",
//     sales: "50 Sales",
//     image:
//       "https://images.pexels.com/photos/4386421/pexels-photo-4386421.jpeg?auto=compress&cs=tinysrgb&w=600"
//   },
//   {
//     title: "Hubsteel – Industry & Manufacturing Factory Theme",
//     author: "by Case-Themes in Business",
//     price: "$47",
//     sales: "23 Sales",
//     image:
//       "https://images.pexels.com/photos/7667442/pexels-photo-7667442.jpeg?auto=compress&cs=tinysrgb&w=600"
//   },
//    {
//     title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
//     author: "by NAAPO in Portfolio",
//     price: "$59",
//     sales: "50 Sales",
//     image:
//       "https://images.pexels.com/photos/7567222/pexels-photo-7567222.jpeg?auto=compress&cs=tinysrgb&w=600"
//   },
 
// ];
// const FeaturedThemes = () => {
//   return (
//     <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 font-sans">
      
//       {/* Left Featured Card */}
//       <div className="bg-white rounded-lg border border-green-300 p-6 text-center shadow-sm ">
//         <h3 className="text-2xl  mt-15 font-semibold text-gray-800 mb-2">
//           Featured themes
//         </h3>
//         <p className="italic text-md text-gray-600 mb-6 mt-7">
//           Every week, our staff personally hand-pick some of the best new website themes from our collection.
//         </p>
//         <button className="bg-[#087096] cursor-pointer hover:bg-green-600 text-white font-medium text-sm px-4 py-2 rounded transition">
//           View all featured themes
//         </button>
//       </div>
//       {/* Themes Grid */}
//       <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
//         {themes.map((theme, i) => (
//           <div
//             key={i}
//             className="relative bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition p-3"
//           >
//             {/* Badge */}
//             {theme.badge && (
//               <span className="absolute top-0 left-0 bg-red-500 text-white text-xs px-2 py-0.5 rounded-tl-lg rounded-br-md">
//                 {theme.badge}
//               </span>
//             )}
//             {/* Image */}
//             <img
//               src={theme.image}
//               alt={theme.title}
//               className="rounded-md w-full h-40 object-cover mb-3"
//             />

//             {/* Content */}
//             <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">
//               {theme.title}
//             </h4>
//             <p className="text-xs text-gray-500 mb-2">{theme.author}</p>

//             {/* Price + Sales */}
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-base font-bold text-gray-800">{theme.price}</span>
//               <span className="text-xs text-gray-500">{theme.sales}</span>
//             </div>

//             {/* Actions */}
//             <div className="flex justify-between items-center gap-2">
//               <button className="flex-1 flex items-center justify-center border border-gray-300 hover:bg-gray-100 rounded-md text-gray-700 px-2 py-1 text-sm">
//                 <ShoppingCart size={16} className="mr-1" />
//               </button>
//               <button className="flex-1 bg-[#087096] text-white border border-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer rounded-md px-2 py-1 text-sm font-medium transition">
//                 Live Preview
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };
// export default FeaturedThemes;


import React from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const themes = [
  {
    title: "AgenRiver – Creative Digital Agency WordPress Theme",
    author: "by themexriver in Creative",
    price: "$29",
    sales: "72 Sales",
    image:
      "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 3,
    badge: "Popular",
  },
  {
    title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
    author: "by NAAPO in Portfolio",
    price: "$59",
    sales: "50 Sales",
    image:
      "https://images.pexels.com/photos/4386421/pexels-photo-4386421.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    badge: "New",
  },
  {
    title: "Hubsteel – Industry & Manufacturing Factory Theme",
    author: "by Case-Themes in Business",
    price: "$47",
    sales: "23 Sales",
    image:
      "https://images.pexels.com/photos/7667442/pexels-photo-7667442.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4,
  },
  {
    title: "Laszlo – Creative Agency & Portfolio Lottie WordPress Theme",
    author: "by NAAPO in Portfolio",
    price: "$59",
    sales: "50 Sales",
    image:
      "https://images.pexels.com/photos/7567222/pexels-photo-7567222.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    badge: "Trending",
  },
];

const StarRating = ({ rating = 0 }) => (
  <div className="flex items-center gap-0.5 mb-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        size={16}
        className={n <= rating ? "text-yellow-400 fill-yellow-300" : "text-gray-300"}
        fill={n <= rating ? "#facc15" : "none"}
      />
    ))}
  </div>
);

const FeaturedThemes = () => {
  const navigate = useNavigate()
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans">
      {/* Left Featured Card */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-200 p-8 text-center shadow-md flex flex-col justify-between">
        <h3 className="text-2xl font-extrabold text-gray-800 mb-3 tracking-tight">
          Featured Themes
        </h3>
        <p className="italic text-md text-gray-600 mb-8 mt-4">
          Every week, our staff hand-picks some of the best new website themes from our collection.
        </p>
        <button   onClick={()=> navigate('/allthememodel')} className="bg-[#087096] hover:from-green-600 hover:to-[#087096] text-white font-semibold text-base px-6 py-2 rounded-lg shadow transition-all duration-200 hover:scale-105">
          View all featured themes
        </button>
      </div>
      {/* Themes Grid */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {themes.map((theme, i) => (
          <div
            key={i}
            className="relative bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-200 p-4 flex flex-col group hover:-translate-y-1"
          >
            {/* Badge */}
            {theme.badge && (
              <span className="absolute top-3 left-3 bg-gradient-to-tr from-green-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow">
                {theme.badge}
              </span>
            )}
            {/* Image */}
            <img
              src={theme.image}
              alt={theme.title}
              className="rounded-xl w-full h-44 object-cover mb-4 border border-gray-200 group-hover:scale-105 transition-transform duration-200"
            />

            {/* Content */}
            <h4 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
              {theme.title}
            </h4>
            <p className="text-xs text-gray-500 mb-2">{theme.author}</p>

            {/* Rating */}
            <StarRating rating={theme.rating} />

            {/* Price + Sales */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-[#087096]">{theme.price}</span>
              <span className="text-xs text-gray-500">{theme.sales}</span>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center gap-2 mt-auto">
              <button onClick={()=>navigate('/cart')} className="flex-1 flex items-center justify-center border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-700 px-2 py-2 text-sm transition-all duration-150">
                <ShoppingCart size={18} className="mr-1 font-bold" />
                <span className="font-bold">Add</span>
              </button>
              <button onClick={()=> navigate('/livepreview2')} className="flex-1 bg-[#087096]  text-white border border-blue-500 hover:from-green-600 hover:to-[#087096] hover:text-white cursor-pointer rounded-lg px-2 py-2 text-sm font-semibold shadow transition-all duration-150">
                Live Preview
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedThemes;
