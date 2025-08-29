// import React from "react";
// import { Button } from "../components/ui/button";
// import {useNavigate} from "react-router-dom"


// const domains = [
//   {
//     domain: "britishtoday.com",
//     reserveRange: "25,000 - 49,999 USD",
//     time: "11d 12h",
//     traffic: "26",
//     bids: 0,
//     currentBid: null,
//     isShowcase: true
//   },
//   {
//     domain: "ustv.com",
//     reserveRange: "50,000 - 99,999 USD",
//     time: "10d 20h",
//     traffic: "< 10",
//     bids: 0,
//     currentBid: null,
//     isShowcase: true
//   },
//   {
//     domain: "mccormick.fr",
//     reserveRange: null,
//     time: "4h 43m",
//     traffic: "461",
//     bids: 1,
//     currentBid: "500 EUR"
//   },
//   {
//     domain: "conciergeservice.de",
//     reserveRange: null,
//     time: "5h 45m",
//     traffic: "172",
//     bids: 1,
//     currentBid: "100 EUR"
//   },
//   {
//     domain: "agendaya.com",
//     reserveRange: null,
//     time: "7h 22m",
//     traffic: "2904",
//     bids: 1,
//     currentBid: "60 USD"
//   },
//   {
//     domain: "geosemantics.com",
//     reserveRange: null,
//     time: "1d 7h",
//     traffic: "< 10",
//     bids: 0,
//     currentBid: "50 EUR"
//   },
//   {
//     domain: "bytecom.io",
//     reserveRange: "100 - 499 USD",
//     time: "1d 23h",
//     traffic: "< 10",
//     bids: 0,
//     currentBid: null
//   },
//   {
//     domain: "aixxx.ai",
//     reserveRange: "1,000 - 4,999 USD",
//     time: "1d 23h",
//     traffic: "< 10",
//     bids: 0,
//     currentBid: null
//   }
// ];

// const DomainAuctionTable = () => {
//   const navigate = useNavigate();
//   return (
//     <div className="overflow-x-auto p-4">
//       <h2 className="mb-4 text-center font-bold text-2xl">Domain Auction</h2>
//       <table className="w-full text-sm text-left border border-gray-300">
//         <thead className="bg-blue-900 text-white">
//           <tr>
//             <th className="px-3 py-2">Domain</th>
//             <th className="px-3 py-2">Reserve Range</th>
//             <th className="px-3 py-2">Time remaining</th>
//             <th className="px-3 py-2"> User Active</th>
//             <th className="px-3 py-2">Bids</th>
//             <th className="px-3 py-2">Current Bid</th>
//             <th className="px-3 py-2"></th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr className="bg-[#087456] text-white text-xs font-bold">
//             <td className="px-3 py-2" colSpan="7">Showcases</td>
//           </tr>
//           {domains.map((item, index) => (
//             <tr
//               key={index}
//               className={`${
//                 item.isShowcase ? "bg-blue-100" : "bg-white"
//               } border-b hover:bg-gray-50 transition`}
//             >
//               <td className="px-3 py-2">
//                 <input type="checkbox" className="mr-2" />
//                 {item.domain}
//               </td>
//               <td className="px-3 py-2">
//                 {item.reserveRange || "-"}
//               </td>
//               <td className="px-3 py-2">{item.time}</td>
//               <td className="px-3 py-2">{item.traffic}</td>
//               <td className="px-3 py-2">{item.bids}</td>
//               <td className="px-3 py-2">
//                 {item.currentBid || "-"}
//               </td>
//               <td className="px-3 py-2">
//                 <button className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded">
//                   In auction
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <Button onClick={()=>navigate('/domain')} className={" bg-[#087096] mt-5 cursor-pointer hover:scale-103 text-white ml-150"}>View More</Button>
//     </div>
//   );
// };

// export default DomainAuctionTable;


import React from "react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { BadgeCheck } from "lucide-react";

const domains = [
  {
    domain: "britishtoday.com",
    reserveRange: "25,000 - 49,999 USD",
    time: "11d 12h",
    traffic: "26",
    bids: 0,
    currentBid: null,
    isShowcase: true
  },
  {
    domain: "ustv.com",
    reserveRange: "50,000 - 99,999 USD",
    time: "10d 20h",
    traffic: "< 10",
    bids: 0,
    currentBid: null,
    isShowcase: true
  },
  {
    domain: "mccormick.fr",
    reserveRange: null,
    time: "4h 43m",
    traffic: "461",
    bids: 1,
    currentBid: "500 EUR"
  },
  {
    domain: "conciergeservice.de",
    reserveRange: null,
    time: "5h 45m",
    traffic: "172",
    bids: 1,
    currentBid: "100 EUR"
  },
  {
    domain: "agendaya.com",
    reserveRange: null,
    time: "7h 22m",
    traffic: "2904",
    bids: 1,
    currentBid: "60 USD"
  },
  {
    domain: "geosemantics.com",
    reserveRange: null,
    time: "1d 7h",
    traffic: "< 10",
    bids: 0,
    currentBid: "50 EUR"
  },
  {
    domain: "bytecom.io",
    reserveRange: "100 - 499 USD",
    time: "1d 23h",
    traffic: "< 10",
    bids: 0,
    currentBid: null
  },
  {
    domain: "grok.ai",
    reserveRange: "1,000 - 4,999 USD",
    time: "1d 23h",
    traffic: "< 10",
    bids: 0,
    currentBid: null
  }
];
const HomeAuction = () => {
  const navigate = useNavigate();

  const getTrafficColor = (traffic) => {
    if (traffic.includes("<")) return "bg-gray-200 text-gray-600";
    if (parseInt(traffic) < 100) return "bg-yellow-100 text-yellow-700";
    if (parseInt(traffic) < 1000) return "bg-blue-100 text-blue-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="p-6 bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#0e3558]">
        🌐 Domain Auction
      </h2>

      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full text-sm text-left bg-white">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-4 py-3">Domain</th>
              <th className="px-4 py-3">Reserve</th>
              <th className="px-4 py-3">⏱ Time Left</th>
              <th className="px-4 py-3">👤 Traffic</th>
              <th className="px-4 py-3">📊 Bids</th>
              <th className="px-4 py-3">💰 Current Bid</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan="7" className="bg-[#087456] text-white text-xs font-bold px-4 py-2">
                <BadgeCheck size={16} className="inline mr-1 mb-1" /> Showcase Domains
              </td>
            </tr>

            {domains.map((item, index) => (
              <tr
                key={index}
                className={`${
                  item.isShowcase ? "bg-blue-50" : "bg-white"
                } border-b hover:bg-blue-100 transition duration-150`}
              >
                <td className="px-4 py-3 whitespace-nowrap">
                  <input type="checkbox" className="mr-2 accent-[#0e7490]" />
                  <span className="font-semibold text-blue-900">{item.domain}</span>
                </td>

                <td className="px-4 py-3">
                  {item.reserveRange ? (
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                      {item.reserveRange}
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">No reserve</span>
                  )}
                </td>

                <td className="px-4 py-3 text-gray-800 font-medium">{item.time}</td>

                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getTrafficColor(item.traffic)}`}>
                    {item.traffic}
                  </span>
                </td>

                <td className="px-4 py-3">
                  {item.bids > 0 ? (
                    <span className="bg-green-100 text-green-700 font-bold px-2 py-1 rounded text-xs">
                      {item.bids} Bids
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">No Bids</span>
                  )}
                </td>

                <td className="px-4 py-3">
                  {item.currentBid ? (
                    <span className="text-green-800 font-semibold">{item.currentBid}</span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>

                <td className="px-4 py-3 text-center">
                  <Button onClick ={() => navigate('/login')} className="bg-[#0f766e] hover:bg-[#115e59]  text-white px-4 py-1 text-xs rounded shadow">
                    In Auction
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center mt-6">
        <Button
          onClick={() => navigate("/domain")}
          className="bg-[#087096] hover:bg-[#1e40af] cursor-pointer text-white px-6 py-2 text-sm rounded shadow-md hover:scale-105 transition-all"
        >
          View More Domains
        </Button>
      </div>
    </div>
  );
};

export default HomeAuction;
