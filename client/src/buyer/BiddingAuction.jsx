// import React from 'react';
// import { FiClock, FiTrendingUp, FiDollarSign, FiAward, FiStar, FiZap, FiSearch } from 'react-icons/fi';

// const BiddingAuction = () => {
//   const auctions = [
//     {
//       id: 1,
//       domain: 'example.com',
//       reserve: '$500',
//       timeLeft: '2d 5h',
//       traffic: '1.2K',
//       noOfBids: 75,
//       currentBid: '$600',
//       status: 'Active',
//       premium: true,
//       featured: false
//     },
//     {
//       id: 2,
//       domain: 'testsite.org',
//       reserve: '$300',
//       timeLeft: '1d 12h',
//       traffic: '800',
//       noOfBids: 76,
//       currentBid: '$350',
//       status: 'Active',
//       premium: false,
//       featured: false
//     },
//     {
//       id: 3,
//       domain: 'myshop.net',
//       reserve: '$1,000',
//       timeLeft: 'Ended',
//       traffic: '2.5K',
//       noOfBids: 80,
//       currentBid: '$1,200',
//       status: 'Ended',
//       premium: true,
//       featured: false
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-8">
//           <h1 className="text-2xl font-bold text-gray-900 mb-2">Domain Auctions</h1>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Browse and bid on premium domain names
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
//           <div className="bg-white p-4 rounded-lg border border-gray-200">
//             <div className="text-xl font-semibold text-blue-600">142</div>
//             <div className="text-gray-500 text-xs">Active Auctions</div>
//           </div>
//           <div className="bg-white p-4 rounded-lg border border-gray-200">
//             <div className="text-xl font-semibold text-green-600">$82,450</div>
//             <div className="text-gray-500 text-xs">Total Bids Today</div>
//           </div>
//           <div className="bg-white p-4 rounded-lg border border-gray-200">
//             <div className="text-xl font-semibold text-purple-600">24</div>
//             <div className="text-gray-500 text-xs">Ending Soon</div>
//           </div>
//           <div className="bg-white p-4 rounded-lg border border-gray-200">
//             <div className="text-xl font-semibold text-amber-600">15</div>
//             <div className="text-gray-500 text-xs">Premium Domains</div>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div className="mb-6">
//           <div className="relative max-w-md mx-auto">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <FiSearch className="h-5 w-5 text-gray-400" />
//             </div>
//             <input
//               type="text"
//               className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//               placeholder="Search domains..."
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3">
//               <button
//                 type="button"
//                 className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//               >
//                 Filters
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Auction Table */}
//         <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
//           {/* Table Header */}
//           <div className="grid grid-cols-12 bg-gray-50 text-gray-600 text-sm font-medium px-4 py-3 items-center border-b border-gray-200 gap-2">
//             <div className="col-span-6 md:col-span-4 flex items-center">
//               <span>Domain</span>
//               <FiStar className="ml-1 text-amber-400" />
//             </div>
//             <div className="hidden md:flex items-center justify-center md:col-span-2">
//               <FiDollarSign className="text-gray-500 mr-1" />
//               <span>Reserve</span>
//             </div>
//             <div className="hidden md:flex items-center justify-center md:col-span-2">
//               <FiClock className="text-gray-500 mr-1" />
//               <span>Ends In</span>
//             </div>
//             <div className="hidden md:flex items-center justify-center md:col-span-2">
//               <FiTrendingUp className="text-gray-500 mr-1" />
//               <span>Traffic</span>
//             </div>
//             <div className="col-span-6 md:col-span-2 flex justify-end items-center">
//               <FiZap className="text-amber-400 mr-1" />
//               <span>Current Bid</span>
//             </div>
//           </div>

//           {/* Auction Rows */}
//           {auctions.map((auction) => (
//             <div 
//               key={auction.id} 
//               className={`grid grid-cols-12 px-4 py-3 transition-colors ${
//                 auction.featured ? 'bg-blue-50' : 'hover:bg-gray-50'
//               } ${auction.id !== auctions.length ? 'border-b border-gray-100' : ''} gap-2`}
//             >
//               {/* Domain Column */}
//               <div className="col-span-6 md:col-span-4">
//                 <div className="flex items-center space-x-3">
//                   <div className={`flex-shrink-0 h-8 w-8 rounded-lg ${
//                     auction.featured ? 'bg-blue-100' : 'bg-gray-100'
//                   } flex items-center justify-center`}>
//                     {auction.featured ? (
//                       <FiStar className="h-4 w-4 text-blue-600" />
//                     ) : (
//                       <span className="text-sm font-medium text-gray-500">
//                         {auction.domain.charAt(0).toUpperCase()}
//                       </span>
//                     )}
//                   </div>
//                   <div className="min-w-0">
//                     <div className="flex items-center truncate">
//                       <span className="text-sm font-semibold text-gray-900 truncate">{auction.domain}</span>
//                     </div>
//                     <div className="flex items-center mt-1 space-x-1">
//                       <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
//                         auction.status === 'Active' 
//                           ? 'bg-green-100 text-green-800' 
//                           : 'bg-gray-100 text-gray-800'
//                       }`}>
//                         {auction.status}
//                       </span>
//                       {auction.featured && (
//                         <span className="text-xs px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded-full font-medium">
//                           FEATURED
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Reserve Price (hidden on mobile) */}
//               <div className="hidden md:flex justify-center items-center text-sm text-gray-700 font-medium md:col-span-2">
//                 {auction.reserve}
//               </div>

//               {/* Time Left (hidden on mobile) */}
//               <div className="hidden md:flex justify-center items-center md:col-span-2">
//                 <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
//                   auction.status === 'Active' 
//                     ? 'bg-blue-100 text-blue-800' 
//                     : 'bg-gray-100 text-gray-800'
//                 }`}>
//                   {auction.timeLeft}
//                 </span>
//               </div>

//               {/* Traffic (hidden on mobile) */}
//               <div className="hidden md:flex justify-center items-center text-sm text-gray-700 md:col-span-2">
//                 <span className="font-medium">{auction.traffic}</span>
//                 <span className="text-gray-500 text-xs ml-0.5">/mo</span>
//               </div>

//               {/* Current Bid */}
//               <div className="col-span-6 md:col-span-2 flex justify-end items-center">
//                 <span className={`text-sm font-bold ${
//                   auction.status === 'Active' ? 'text-blue-600' : 'text-gray-700'
//                 }`}>
//                   {auction.currentBid}
//                 </span>
//               </div>

//               {/* Mobile Details */}
//               <div className="col-span-12 md:hidden mt-3 pt-3 border-t border-gray-200 grid grid-cols-3 gap-3 text-xs">
//                 <div className="flex items-center space-x-1">
//                   <FiDollarSign className="h-3 w-3 text-gray-400" />
//                   <div>
//                     <div className="text-gray-500">Reserve</div>
//                     <div className="font-medium">{auction.reserve}</div>
//                   </div>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <FiClock className="h-3 w-3 text-gray-400" />
//                   <div>
//                     <div className="text-gray-500">Ends In</div>
//                     <div className="font-medium">{auction.timeLeft}</div>
//                   </div>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <FiTrendingUp className="h-3 w-3 text-gray-400" />
//                   <div>
//                     <div className="text-gray-500">Traffic</div>
//                     <div className="font-medium">{auction.traffic}/mo</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Call to Action */}
//         <div className="mt-8 text-center">
//           <button className="px-4 py-2 bg-white border border-blue-500 text-blue-600 hover:bg-blue-50 font-medium rounded-md shadow-sm transition-colors text-sm">
//             View All Auctions
//           </button>
//           <p className="mt-2 text-gray-500 text-xs">
//             Join thousands of investors bidding on premium domains daily
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BiddingAuction;


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  FiClock, FiTrendingUp, FiDollarSign, FiAward,
  FiStar, FiZap, FiSearch
} from 'react-icons/fi';

const BiddingAuction = () => {
  const [auctions, setAuctions] = useState([]);

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/domains/getdomains");
        setAuctions(res.data);
      } catch (err) {
        console.error("Failed to fetch domains:", err);
      }
    };
    fetchAuctions();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Domain Auctions</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse and bid on premium domain names
          </p>
        </div>

        {/* Stats Cards (you can make these dynamic later) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-xl font-semibold text-blue-600">{auctions.length}</div>
            <div className="text-gray-500 text-xs">Active Auctions</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-xl font-semibold text-green-600">
              ${auctions.reduce((sum, a) => sum + parseFloat(a.current_bid || 0), 0).toFixed(0)}
            </div>
            <div className="text-gray-500 text-xs">Total Bids Value</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-xl font-semibold text-purple-600">
              {auctions.filter(a => a.time_left.includes("h")).length}
            </div>
            <div className="text-gray-500 text-xs">Ending Soon</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-xl font-semibold text-amber-600">
              {auctions.filter(a => a.is_premium).length}
            </div>
            <div className="text-gray-500 text-xs">Premium Domains</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Search domains..."
            />
          </div>
        </div>

        {/* Auction Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border">
          <div className="grid grid-cols-12 bg-gray-50 text-gray-600 text-sm font-medium px-4 py-3 items-center border-b gap-2">
            <div className="col-span-6 md:col-span-4 flex items-center">
              Domain <FiStar className="ml-1 text-amber-400" />
            </div>
            <div className="hidden md:flex justify-center md:col-span-2">
              <FiDollarSign className="text-gray-500 mr-1" />
              Reserve
            </div>
            <div className="hidden md:flex justify-center md:col-span-2">
              <FiClock className="text-gray-500 mr-1" />
              Ends In
            </div>
            <div className="hidden md:flex justify-center md:col-span-2">
              <FiTrendingUp className="text-gray-500 mr-1" />
              Traffic
            </div>
            <div className="col-span-6 md:col-span-2 flex justify-end items-center">
              <FiZap className="text-amber-400 mr-1" />
              Current Bid
            </div>
          </div>

          {/* Table Body */}
          {auctions.map((auction, index) => (
            <div
              key={auction.id}
              className={`grid grid-cols-12 px-4 py-3 gap-2 ${
                auction.featured ? 'bg-blue-50' : 'hover:bg-gray-50'
              } ${index !== auctions.length - 1 ? 'border-b' : ''}`}
            >
              {/* Domain */}
              <div className="col-span-6 md:col-span-4">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    {auction.domain_name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{auction.domain_name}</div>
                    <div className="flex items-center mt-1 space-x-1">
                      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                        auction.time_left.includes("d") ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {auction.time_left.includes("d") ? "Active" : "Ended"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reserve Price */}
              <div className="hidden md:flex justify-center items-center text-sm text-gray-700 font-medium md:col-span-2">
                {auction.reserve_range || "No Reserve"}
              </div>

              {/* Time Left */}
              <div className="hidden md:flex justify-center items-center md:col-span-2">
                <span className="px-2 py-0.5 text-xs rounded-full font-medium bg-blue-100 text-blue-800">
                  {auction.time_left}
                </span>
              </div>

              {/* Traffic */}
              <div className="hidden md:flex justify-center items-center text-sm md:col-span-2">
                <span className="font-medium">{auction.traffic || "--"}</span>
                <span className="text-gray-500 text-xs ml-0.5">/mo</span>
              </div>

              {/* Current Bid */}
              <div className="col-span-6 md:col-span-2 flex justify-end items-center">
                <span className="text-sm font-bold text-blue-600">${auction.current_bid}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-8 text-center">
          <button className="px-4 py-2 bg-white border border-blue-500 text-blue-600 hover:bg-blue-50 font-medium rounded-md shadow-sm transition-colors text-sm">
            View All Auctions
          </button>
          <p className="mt-2 text-gray-500 text-xs">
            Join thousands of investors bidding on premium domains daily
          </p>
        </div>
      </div>
    </div>
  );
};

export default BiddingAuction;
