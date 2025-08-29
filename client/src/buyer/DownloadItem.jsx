// import React, { useState } from 'react';
// import { MdStar } from 'react-icons/md';

// const DownloadItem = ({ title, license, support, rating, purchaseDate, version, downloadUrl, pdfUrl, textUrl }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const handleDownloadClick = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   return (
//     <div className="mb-4">
//       <div className="flex justify-between items-center border border-gray-200 p-4 rounded">
//         <div className="flex-grow">
//           <h3 className="text-lg font-bold mb-1">{title}</h3>
//           <p className="text-sm text-gray-500 mb-1">{license}</p>
//           <p className="text-sm text-gray-500 mb-1">{support}</p>
//           <div className="text-amber-500 text-base">{rating}</div>
//         </div>
//         <div className="flex gap-2">
//           <div className="relative">
//             <button 
//               className="bg-[#087096] text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
//               onClick={handleDownloadClick}
//             >
//               Download ▼
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-1 bg-white shadow-lg rounded z-10 whitespace-nowrap min-w-[280px]">
//                 <a href={downloadUrl} className="block px-4 py-3 hover:bg-gray-100 text-left w-full" target="_blank" rel="noreferrer">All files & documentation</a>
//                 <a href={pdfUrl} className="block px-4 py-3 hover:bg-gray-100 text-left w-full" target="_blank" rel="noreferrer">License certificate (PDF)</a>
//                 <a href={textUrl} className="block px-4 py-3 hover:bg-gray-100 text-left w-full" target="_blank" rel="noreferrer">License certificate (text)</a>
//               </div>
//             )}
//           </div>
//           <button className="bg-gray-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none flex items-center gap-1">
//             Rating <MdStar className="text-yellow-400" />
//           </button>
//         </div>
//       </div>
//       <div className="flex justify-end mt-1">
//         <div className="text-sm text-gray-500 flex gap-4">
//           <p>Purchased: {purchaseDate}</p>
//           <p>Version: {version}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DownloadItem;
