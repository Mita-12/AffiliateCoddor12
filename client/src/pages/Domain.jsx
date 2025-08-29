// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "../components/ui/input";
// import Navbar from "./Navbar";
// import Footer from "./Footer";
// import { BadgeCheck, Search, ArrowUpDown } from "lucide-react";

// const domains = [
//   { domain: "bg8.com", reserveRange: "1,000 - 2,000 USD", time: "7d", traffic: "128", bids: 75, currentBid: "$1,551.87", isShowcase: true },
//   { domain: "newportnh.net", reserveRange: "1,000 - 1,999 USD", time: "2d", traffic: "98", bids: 52, currentBid: "$1,225" },
//   { domain: "brutus.ai", reserveRange: "500 - 1,000 USD", time: "2d", traffic: "< 10", bids: 47, currentBid: "$677", isShowcase: true },
//   { domain: "nightstudio.com", reserveRange: null, time: "4d", traffic: "241", bids: 45, currentBid: "$500" },
//   { domain: "workload.ai", reserveRange: "2,000 - 2,500 USD", time: "10h", traffic: "302", bids: 44, currentBid: "$2,339" },
//   { domain: "openvalue.io", reserveRange: "800 - 1,000 USD", time: "1d", traffic: "< 10", bids: 40, currentBid: "$899" },
//   { domain: "blockstudio.net", reserveRange: null, time: "5d", traffic: "180", bids: 33, currentBid: "$1,299" },
//   { domain: "nextpulse.org", reserveRange: null, time: "6d", traffic: "122", bids: 30, currentBid: "$349" },
//   { domain: "skybyte.dev", reserveRange: "1,000 - 1,200 USD", time: "3d", traffic: "450", bids: 20, currentBid: "$1,120" },
//   { domain: "buildkit.app", reserveRange: null, time: "8h", traffic: "< 10", bids: 28, currentBid: "$950" },
//   { domain: "newportnh.net", reserveRange: "1,000 - 1,999 USD", time: "2d", traffic: "98", bids: 52, currentBid: "$1,225" },
//   { domain: "brutus.ai", reserveRange: "500 - 1,000 USD", time: "2d", traffic: "< 10", bids: 47, currentBid: "$677", isShowcase: true },
//   { domain: "nightstudio.com", reserveRange: null, time: "4d", traffic: "241", bids: 45, currentBid: "$500" },
//   { domain: "workload.ai", reserveRange: "2,000 - 2,500 USD", time: "10h", traffic: "302", bids: 44, currentBid: "$2,339" },
//   { domain: "openvalue.io", reserveRange: "800 - 1,000 USD", time: "1d", traffic: "< 10", bids: 40, currentBid: "$899" },
//   { domain: "blockstudio.net", reserveRange: null, time: "5d", traffic: "180", bids: 33, currentBid: "$1,299" },
//   { domain: "nextpulse.org", reserveRange: null, time: "6d", traffic: "122", bids: 30, currentBid: "$349" },
//   { domain: "skybyte.dev", reserveRange: "1,000 - 1,200 USD", time: "3d", traffic: "450", bids: 20, currentBid: "$1,120" },
// ];

// const getTrafficColor = (traffic) => {
//   if (traffic.includes("<")) return "bg-gray-200 text-gray-600";
//   const num = parseInt(traffic);
//   if (num < 100) return "bg-yellow-100 text-yellow-700";
//   if (num < 1000) return "bg-blue-100 text-blue-700";
//   return "bg-green-100 text-green-700";
// };

// const banners = [
//   {
//     id: 1,
//     title: "Summer Sale!",
//     subtitle: "Up to 30% off all products. Limited time only.",
//     image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
//   },
//   {
//     id: 2,
//     title: "Free Shipping",
//     subtitle: "On all orders over $50. Shop now!",
//     image: "https://images.pexels.com/photos/574070/pexels-photo-574070.jpeg",
//   },
// ];


// const DomainAuction = () => {
//   const [page, setPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const itemsPerPage = 5;

//   // Filter domains based on search term
//   const filteredDomains = domains.filter(domain =>
//     domain.domain.toLowerCase().includes(searchTerm.toLowerCase())
//   );




//   // Sort domains
//   const sortedDomains = [...filteredDomains].sort((a, b) => {
//     if (sortConfig.key) {
//       if (a[sortConfig.key] < b[sortConfig.key]) {
//         return sortConfig.direction === 'ascending' ? -1 : 1;
//       }
//       if (a[sortConfig.key] > b[sortConfig.key]) {
//         return sortConfig.direction === 'ascending' ? 1 : -1;
//       }
//     }
//     return 0;
//   });

//   const totalPages = Math.ceil(sortedDomains.length / itemsPerPage);
//   const startIndex = (page - 1) * itemsPerPage;
//   const currentPageDomains = sortedDomains.slice(startIndex, startIndex + itemsPerPage);

//   const requestSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//     setPage(1); // Reset to first page when sorting changes
//   };

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setPage(1); // Reset to first page when search changes
//   };

//   return (
//     <>
//       <Navbar />
//     {/* //banner */}
//     <div className="relative  mt-[80px] overflow-hidden rounded-b-lg shadow-lg mb-8">
//         <div className="flex w-full h-48 md:h-64 overflow-x-auto snap-x snap-mandatory">
//           {banners.map((banner) => (
//             <div key={banner.id} className="w-full flex-shrink-0 snap-start relative group">
//               <img
//                 src={banner.image}
//                 alt={banner.title}
//                 className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
//                 loading="lazy"
//               />
//               <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 text-center text-white">
//                 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
//                   {banner.title}
//                 </h2>
//                 <p className="text-sm sm:text-base md:text-lg group-hover:text-yellow-200 transition-colors">
//                   {banner.subtitle}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>


//       <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 px-6 py-10">
//         <h2 className="text-4xl font-extrabold text-center mb-8 text-[#0e3558]">🔥 Domain Auction</h2>

//         {/* Search and Filter Controls */}
//         <div className="flex justify-between items-center mb-6 gap-4">
//           <div className="relative w-full max-w-md">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <Input
//               type="text"
//               placeholder="Search domains..."
//               className="pl-10 w-full"
//               value={searchTerm}
//               onChange={handleSearch}
//             />
//           </div>
//           <div className="flex gap-2">
//             <Button variant="outline" onClick={() => requestSort('currentBid')}>
//               <ArrowUpDown className="h-4 w-4 mr-2" />
//               Sort by Bid
//             </Button>
//             <Button variant="outline" onClick={() => requestSort('bids')}>
//               <ArrowUpDown className="h-4 w-4 mr-2" />
//               Sort by Bids
//             </Button>
//           </div>
//         </div>

//         <div className="rounded-xl shadow-lg border border-gray-200 bg-white">
//   {/* Table View (md and up) */}
//   <div className="hidden md:block overflow-x-auto">
//     <table className="w-full text-sm text-left">
//       <thead className="bg-[#1e3a8a] text-white">
//         <tr>
//           <th className="px-4 py-3">Domain</th>
//           <th className="px-4 py-3">Reserve</th>
//           <th className="px-4 py-3">⏱ Time Left</th>
//           <th className="px-4 py-3">👤 Traffic</th>
//           <th className="px-4 py-3">📊 Bids</th>
//           <th className="px-4 py-3">💰 Current Bid</th>
//           <th className="px-4 py-3 text-center">Status</th>
//         </tr>
//       </thead>
//       <tbody>
//         {currentPageDomains.some((d) => d.isShowcase) && (
//           <tr>
//             <td colSpan="7" className="bg-[#087456] text-white text-xs font-bold px-4 py-2">
//               <BadgeCheck size={16} className="inline mr-1 mb-1" /> Showcase Domains
//             </td>
//           </tr>
//         )}
//         {currentPageDomains.map((item, index) => (
//           <tr
//             key={index}
//             className={`${item.isShowcase ? "bg-blue-50" : "bg-white"} border-b hover:bg-blue-100 transition duration-150`}
//           >
//             <td className="px-4 py-3 whitespace-nowrap">
//               <input type="checkbox" className="mr-2 accent-[#0e7490]" />
//               <span className="font-semibold text-blue-900">{item.domain}</span>
//             </td>
//             <td className="px-4 py-3">
//               {item.reserveRange ? (
//                 <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
//                   {item.reserveRange}
//                 </span>
//               ) : (
//                 <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">No reserve</span>
//               )}
//             </td>
//             <td className="px-4 py-3 text-gray-800 font-medium">{item.time}</td>
//             <td className="px-4 py-3">
//               <span className={`px-2 py-1 rounded text-xs font-semibold ${getTrafficColor(item.traffic)}`}>
//                 {item.traffic}
//               </span>
//             </td>
//             <td className="px-4 py-3">
//               {item.bids > 0 ? (
//                 <span className="bg-green-100 text-green-700 font-bold px-2 py-1 rounded text-xs">
//                   {item.bids} Bids
//                 </span>
//               ) : (
//                 <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">No Bids</span>
//               )}
//             </td>
//             <td className="px-4 py-3">
//               {item.currentBid ? (
//                 <span className="text-green-800 font-semibold">{item.currentBid}</span>
//               ) : (
//                 <span className="text-gray-400">-</span>
//               )}
//             </td>
//             <td className="px-4 py-3 text-center">
//               <Button className="bg-[#0f766e] hover:bg-[#115e59] text-white px-4 py-1 text-xs rounded shadow">
//                 In Auction
//               </Button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>
//   {/* Card View (mobile) */}
//   <div className="block md:hidden">
//     {currentPageDomains.some((d) => d.isShowcase) && (
//       <div className="bg-[#087456] text-white text-xs font-bold px-4 py-2 rounded-t-xl">
//         <BadgeCheck size={16} className="inline mr-1 mb-1" /> Showcase Domains
//       </div>
//     )}
//     {currentPageDomains.map((item, index) => (
//       <div
//         key={index}
//         className={`border-b p-4 ${item.isShowcase ? "bg-blue-50" : "bg-white"} flex flex-col gap-2`}
//       >
//         <div className="flex items-center">
//           <input type="checkbox" className="mr-2 accent-[#0e7490]" />
//           <span className="font-semibold text-blue-900">{item.domain}</span>
//         </div>
//         <div>
//           <span className="font-semibold">Reserve: </span>
//           {item.reserveRange ? (
//             <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
//               {item.reserveRange}
//             </span>
//           ) : (
//             <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">No reserve</span>
//           )}
//         </div>
//         <div>
//           <span className="font-semibold">⏱ Time Left: </span>
//           <span className="text-gray-800 font-medium">{item.time}</span>
//         </div>
//         <div>
//           <span className="font-semibold">👤 Traffic: </span>
//           <span className={`px-2 py-1 rounded text-xs font-semibold ${getTrafficColor(item.traffic)}`}>
//             {item.traffic}
//           </span>
//         </div>
//         <div>
//           <span className="font-semibold">📊 Bids: </span>
//           {item.bids > 0 ? (
//             <span className="bg-green-100 text-green-700 font-bold px-2 py-1 rounded text-xs">
//               {item.bids} Bids
//             </span>
//           ) : (
//             <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">No Bids</span>
//           )}
//         </div>
//         <div>
//           <span className="font-semibold">💰 Current Bid: </span>
//           {item.currentBid ? (
//             <span className="text-green-800 font-semibold">{item.currentBid}</span>
//           ) : (
//             <span className="text-gray-400">-</span>
//           )}
//         </div>
//         <div>
//           <Button className="bg-[#0f766e] hover:bg-[#115e59] text-white px-4 py-1 text-xs rounded shadow mt-2">
//             In Auction
//           </Button>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>


//         {/* Pagination Controls */}
//         <div className="flex justify-center items-center gap-4 mt-8">
//           <Button
//             variant="outline"
//             onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//             disabled={page === 1}
//           >
//             Previous
//           </Button>
//           <span className="text-sm text-gray-600">
//             Page {page} of {totalPages}
//           </span>
//           <Button
//             variant="outline"
//             onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
//             disabled={page === totalPages}
//           >
//             Next
//           </Button>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default DomainAuction;

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BadgeCheck, Search, ArrowUpDown } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert"


const getTrafficColor = (traffic) => {
  if (traffic.includes("<")) return "bg-gray-200 text-gray-600";
  const num = parseInt(traffic);
  if (num < 100) return "bg-yellow-100 text-yellow-700";
  if (num < 1000) return "bg-blue-100 text-blue-700";
  return "bg-green-100 text-green-700";
};

const DomainAuction = () => {
  const [domains, setDomains] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "ascending" });
  const [page, setPage] = useState(1);
  const [bidAmount, setBidAmount] = useState({});
  const [userId, setUserId] = useState(null);
  const itemsPerPage = 5;
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();
useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (storedUser?.id) {
    setUserId(storedUser.id);
    setUserRole(storedUser.role); // assuming role is stored on login
  }
}, []);


  // useEffect(() => {
  //   const fetchDomains = async () => {
  //     try {
  //       const res = await fetch("http://localhost:3000/api/domains");
  //       const data = await res.json();
  //       setDomains(data);
  //     } catch (error) {
  //       console.error("Failed to fetch domains:", error);
  //     }
  //   };
  //   fetchDomains();
  // }, []);

   useEffect(() => {
  const fetchDomains = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/domains/getDomains");
      setDomains(res.data);
    } catch (error) {
      console.error("Failed to fetch domains:", error);
    }
  };

  fetchDomains();
}, []);


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      setUserId(storedUser.id);
    }
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
    setPage(1);
  };

  const filteredDomains = domains.filter((domain) =>
    domain.domain_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedDomains = [...filteredDomains].sort((a, b) => {
    if (sortConfig.key) {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === "ascending" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "ascending" ? 1 : -1;
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedDomains.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const currentPageDomains = sortedDomains.slice(startIndex, startIndex + itemsPerPage);

  const handleBidChange = (id, value) => {
    setBidAmount((prev) => ({ ...prev, [id]: value }));
  };

  const placeBid = async (id) => {
  const amount = parseFloat(bidAmount[id]);
  if (!amount || amount <= 0) return alert("Enter valid bid");
  if (!userId) return alert("Please log in to place a bid");

  try {
    const res = await axios.post(`http://localhost:3000/api/domains/placeBid/${id}/bid`, {
      bidAmount: amount,
      userId,
    });

    alert(res.data.message);
    setBidAmount((prev) => ({ ...prev, [id]: "" }));

    // Refresh domains
    const { data } = await axios.get("http://localhost:3000/api/domains/getDomains");
    setDomains(data);
  } catch (error) {
    console.error("Failed to place bid:", error);
    alert("Failed to place bid. Try again.");
  }
};

  // const placeBid = async (id) => {
  //   const amount = parseFloat(bidAmount[id]);
  //   if (!amount || amount <= 0) return alert("Enter valid bid");
  //   if (!userId) return alert("Please log in to place a bid");

  //   try {
  //     const res = await fetch(`http://localhost:3000/api/domains/${id}/bid`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ bidAmount: amount, userId })
  //     });

  //     const result = await res.json();
  //     alert(result.message);
  //     setBidAmount((prev) => ({ ...prev, [id]: "" }));

  //     // Refresh domains
  //     const newRes = await fetch("http://localhost:3000/api/domains");
  //     const data = await newRes.json();
  //     setDomains(data);
  //   } catch (error) {
  //     console.error("Failed to bid:", error);
  //   }
  // };

  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-20 px-6 py-10 bg-gradient-to-br from-white to-gray-100">
        <h2 className="text-4xl font-extrabold text-center mb-2 text-[#0e3558]">🔥 Domain Auction</h2>
        <p className="text-center mb-6 text-gray-500">
          {userId ? `Logged in as User ID: ${userId}` : "🔒 Please log in to place a bid"}
        </p>

        {/* Search and Sort */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search domains..."
              className="pl-10"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => requestSort("current_bid")}>
              <ArrowUpDown className="h-4 w-4 mr-2" />
              Sort by Bid
            </Button>
            <Button variant="outline" onClick={() => requestSort("bids")}>
              <ArrowUpDown className="h-4 w-4 mr-2" />
              Sort by Bids
            </Button>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto shadow rounded-lg bg-white border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#1e3a8a] text-white">
              <tr>
                <th className="px-4 py-3">Domain</th>
                <th className="px-4 py-3">Starting Bid</th>
                <th className="px-4 py-3">⏱ Time Left</th>
                {/* <th className="px-4 py-3">👤 Traffic</th> */}
                <th className="px-4 py-3">📊 Bids</th>
                <th className="px-4 py-3">💰 Current Bid</th>
                <th className="px-4 py-3">Bid</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentPageDomains.map((item) => (
                <tr key={item.id} className="border-b hover:bg-blue-50">
                  <td className="px-4 py-3 font-semibold text-blue-900">{item.domain_name}</td>
                  <td className="px-4 py-3">
                    {item.reserve_range ? (
                      <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                        {item.reserve_range}
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">No reserve</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{item.time_left}</td>
                  {/* <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getTrafficColor(item.traffic)}`}>
                      {item.traffic}
                    </span>
                  </td> */}
                  <td className="px-4 py-3 text-green-700 font-bold">{item.bids}</td>
                  <td className="px-4 py-3 text-green-800 font-semibold">${item.current_bid}</td>
                  {/* <td className="px-4 py-3">
                    <Input
                      type="number"
                      min="0"
                      value={bidAmount[item.id] || ""}
                      onChange={(e) => handleBidChange(item.id, e.target.value)}
                      className="w-24 text-sm"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      className="bg-[#0f766e] hover:bg-[#115e59] text-white text-xs"
                      onClick={() => placeBid(item.id)}
                    >
                      Place Bid
                    </Button>
                  </td> */}

                {/* seller cant bid their own domain */}
                  {/* <td className="px-4 py-3">
  <Input
    type="number"
    min="0"
    value={bidAmount[item.id] || ""}
    onChange={(e) => handleBidChange(item.id, e.target.value)}
    className="w-24 text-sm"
    disabled={item.sellerId === userId}
  />
</td>
<td className="px-4 py-3">
  <Button
    className="bg-[#0f766e] hover:bg-[#115e59] text-white text-xs"
    onClick={() => placeBid(item.id)}
    disabled={item.sellerId === userId}
  >
    {item.sellerId === userId ? "Not Allowed" : "Place Bid"}
  </Button>
</td> */}

<td className="px-4 py-3">
  <Input
    type="number"
    min="0"
    value={bidAmount[item.id] || ""}
    onChange={(e) => handleBidChange(item.id, e.target.value)}
    className="w-24 text-sm"
    disabled={userRole === "seller"}
  />
</td>
<td className="px-4 py-3">
  <Button
    className="bg-[#0f766e] hover:bg-[#115e59] text-white text-xs"
    onClick={() => {
      if (!userId) {
        swal({
          title: "Login Required",
          text: "You need to log in as a buyer to place a bid.",
          icon: "warning",
          buttons: {
            cancel: "Cancel",
            login: {
              text: "Login as Buyer",
              value: "loginBuyer",
            },
          },
        }).then((value) => {
          if (value === "loginBuyer") {
            navigate("/login?role=buyer");
          }
        });
        return;
      }

      if (userRole === "seller") {
       swal({
          title: "Seller Not Allowed",
          text: "You need to log in as a buyer to place a bid.",
          icon: "warning",
          buttons: {
            cancel: "Cancel",
            login: {
              text: "Login as Buyer",
              value: "loginBuyer",
            },
          },
        }).then((value) => {
          if (value === "loginBuyer") {
            navigate("/login?role=buyer");
          }
        });
        return;
      }

      placeBid(item.id);
    }}
    disabled={false}
  >
    {userRole === "seller" ? "Not Allowed" : "Place Bid"}
  </Button>
</td>


                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <Button
            variant="outline"
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DomainAuction;