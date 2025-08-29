import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import swal from 'sweetalert';

const DomainAuctionSection = () => {
  const [auctions, setAuctions] = useState([]);
  const [biddingHistory, setBiddingHistory] = useState([]);
  const navigate = useNavigate();
  const { userId } = useParams();
  const sellerId = userId || null;

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/domains/getdomains");
        setAuctions(res.data || []);
      } catch (err) {
        console.error("Failed to fetch domains:", err);
      }
    };

    const fetchBiddingHistory = async () => {
      try {
        if (!sellerId) return;
        const res = await axios.get(`http://localhost:3000/api/domains/biddingHistory/${sellerId}`);
        setBiddingHistory(res.data || []);
      } catch (err) {
        console.error("Failed to fetch bidding history:", err);
      }
    };

    fetchAuctions();
    fetchBiddingHistory();
  }, [sellerId]);

 const handlePauseToggle = async (domainId, bidId) => {
  try {
    // Toggle domain status
    const res = await axios.patch(`http://localhost:3000/api/domains/${domainId}/status`);
    const updatedStatus = res.data.status;

    // Update auctions
    setAuctions(prev =>
      prev.map(d =>
        d.id === domainId ? { ...d, status: updatedStatus } : d
      )
    );

    // Update bidding history based on bidId
    setBiddingHistory(prev =>
      prev.map(b =>
        b.bid_id === bidId ? { ...b, status: updatedStatus } : b
      )
    );
  } catch (err) {
    console.error("Error toggling status:", err);
    alert("Failed to update status");
  }
};


  const handleConfirmBid = async (bidId) => {
    const confirm = await swal({
      title: "Are you sure?",
      text: "Do you want to confirm this bid?",
      icon: "warning",
      buttons: ["No", "Yes"],
      dangerMode: true,
    });

    if (!confirm) return;

    try {
      const res = await axios.post(`http://localhost:3000/api/domains/confirmBid/${bidId}`);
      if (res.data.success) {
        swal("Confirmed!", "Bid has been confirmed.", "success");
      }
    } catch (err) {
      console.error("Error confirming bid:", err);
      swal("Failed", "Unable to confirm the bid.", "error");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Domain Auctions</h2>
          <p className="text-gray-500">Browse and bid on premium domains</p>
        </div>
        <Button onClick={() => navigate("/list-domain")}>
          List a Domain
        </Button>
      </div>

      {/* BIDDING HISTORY */}
      <h3 className="font-medium text-lg text-gray-800 mb-4">Recent Bidding History</h3>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Domain</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bidder</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bid Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {biddingHistory.length > 0 ? (
              biddingHistory.map((bid, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{bid.domain_name}</td>
                  <td className="px-6 py-4 text-gray-800">{bid.bidder_name}</td>
                  <td className="px-6 py-4 text-green-700 font-semibold">${bid.bid_amount}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(bid.bid_time).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleConfirmBid(bid.bid_id)}
                      className="border-green-600 text-green-700 hover:bg-green-50"
                    >
                      Confirm Bid
                    </Button>
                   <Button
                    variant="outline"
                     size="sm"
                        onClick={() => handlePauseToggle(bid.domain_id, bid.bid_id)} // Pass both domainId and bidId
                      className="border-yellow-600 text-yellow-700 hover:bg-yellow-50"
                      >
                   {bid.status === 'paused' ? 'Resume' : 'Pause'}
                   </Button>

                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                  No bidding history found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DomainAuctionSection;


// import React, { useEffect, useState } from 'react';
// import { Button } from "@/components/ui/button";
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import swal from 'sweetalert';

// const DomainAuctionSection = () => {
//   const [auctions, setAuctions] = useState([]);
//   const [biddingHistory, setBiddingHistory] = useState([]);
//   const navigate = useNavigate();
//   const { userId } = useParams();

//   const sellerId = userId || null;

//   useEffect(() => {
//     const fetchAuctions = async () => {
//       try {
//         const res = await axios.get("http://localhost:3000/api/domains/getdomains");
//         setAuctions(res.data || []);
//       } catch (err) {
//         console.error("Failed to fetch domains:", err);
//       }
//     };

//     const fetchBiddingHistory = async () => {
//       try {
//         if (!sellerId) return;
//         const res = await axios.get(`http://localhost:3000/api/domains/biddingHistory/${sellerId}`);
//         setBiddingHistory(res.data || []);
//         // console.log(biddingHistory);
        
//       } catch (err) {
//         console.error("Failed to fetch bidding history:", err);
//       }
//     };

//     fetchAuctions();
//     fetchBiddingHistory();
//   }, [sellerId]);

//    const handlePauseToggle = async (id) => {
//   try {
//     const res = await axios.patch(`http://localhost:3000/api/domains/${id}/status`);
//     const updatedStatus = res.data.status;

//     // Update local state
//     setAuctions(prev =>
//       prev.map(d =>
//         d.id === id ? { ...d, status: updatedStatus } : d
//       )
//     );
//   } catch (err) {
//     console.error("Error toggling status:", err);
//     alert("Failed to update status");
//   }
// };

//   const handleConfirmBid = async (bidId) => {
//     const confirm = await swal({
//       title: "Are you sure?",
//       text: "Do you want to confirm this bid?",
//       icon: "warning",
//       buttons: ["No", "Yes"],
//       dangerMode: true,
//     });
//     console.log(`Confirming bid with ID: ${bidId}`);

//     if (!confirm) return;

//     try {
//       const res = await axios.post(`http://localhost:3000/api/domains/confirmBid/${bidId}`);
//       if (res.data.success) {
//         swal("Confirmed!", "Bid has been confirmed.", "success");
//         // Optionally refetch
//       }
//     } catch (err) {
//       console.error("Error confirming bid:", err);
//       swal("Failed", "Unable to confirm the bid.", "error");
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">Domain Auctions</h2>
//           <p className="text-gray-500">Browse and bid on premium domains</p>
//         </div>
//         <Button onClick={() => navigate("/list-domain")}>
//           List a Domain
//         </Button>
//       </div>

//       {/* LIVE AUCTIONS */}
//       {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         {auctions.map(auction => (
//           <div key={auction.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all">
//             <div className="bg-gray-50 rounded-lg mb-4 p-4">
//               <h3 className="text-xl font-bold text-center text-gray-800">{auction.domain_name}</h3>
//             </div>
//             <div className="space-y-3">
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Current Bid</span>
//                 <span className="font-medium">${auction.current_bid || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Bids</span>
//                 <span className="font-medium">{auction.bids || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Ends In</span>
//                 <span className="font-medium">{auction.time_left || 'N/A'}</span>
//               </div>
//               <div className="flex justify-between items-center pt-2">
//                 <span className={`text-sm px-2.5 py-0.5 rounded-full ${
//                   auction.time_left?.includes("d")
//                     ? 'bg-green-100 text-green-800'
//                     : 'bg-gray-100 text-gray-800'
//                 }`}>
//                   {auction.time_left?.includes("d") ? "Active" : "Ended"}
//                 </span>
//                 <Button variant="outline" size="sm">
//                   {auction.time_left?.includes("d") ? "Place Bid" : "View"}
//                 </Button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div> */}

//       {/* BIDDING HISTORY */}
//       <h3 className="font-medium text-lg text-gray-800 mb-4">Recent Bidding History</h3>
//       <div className="overflow-x-auto rounded-lg border border-gray-200">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Domain</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bidder</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bid Amount</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {biddingHistory.length > 0 ? (
//               biddingHistory.map((bid, i) => (
//                 <tr key={i} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 font-medium text-gray-900">{bid.domain_name}</td>
//                   <td className="px-6 py-4 text-gray-800">{bid.bidder_name}</td>
//                   <td className="px-6 py-4 text-green-700 font-semibold">${bid.bid_amount}</td>
//                   <td className="px-6 py-4 text-gray-500">
//                     {new Date(bid.bid_time).toLocaleString()}
//                   </td>
                  
//                   <td className="px-6 py-4">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => handleConfirmBid(bid.bid_id)}
//                       className="border-green-600 text-green-700 hover:bg-green-50"
//                     >
//                       Confirm Bid
//                     </Button>
//                      <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => handlePauseToggle(bid.domain_id)}
//                       className="border-green-600 ml-3 text-green-700 hover:bg-green-50"
//                     >
//                       Pause Bid
//                     </Button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
//                   No bidding history found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DomainAuctionSection;


// import React, { useEffect, useState } from 'react';
// import { Button } from "@/components/ui/button";
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';

// const DomainAuctionSection = () => {
//   const [auctions, setAuctions] = useState([]);
//   const [biddingHistory, setBiddingHistory] = useState([]);
//   const navigate = useNavigate();

//   // useEffect(() => {
//   //   const fetchAuctions = async () => {
//   //     try {
//   //       const res = await axios.get("http://localhost:3000/api/domains/getdomains");
//   //       setAuctions(res.data);
//   //     } catch (err) {
//   //       console.error("Failed to fetch domains:", err);
//   //     }
//   //   };

//   //   const fetchBiddingHistory = async () => {
//   //     try {
//   //       const res = await axios.get("http://localhost:3000/api/domains/getBiddingHistory");
//   //       setBiddingHistory(res.data);
//   //     } catch (err) {
//   //       console.error("Failed to fetch bidding history:", err);
//   //     }
//   //   };

//   //   fetchAuctions();
//   //   fetchBiddingHistory();
//   // }, []);
// const {userId} = useParams()
//       console.log(`Fetching bidding history for seller ID: ${userId}`);
//       const sellerId = userId || null;
// console.log(sellerId);

//   useEffect(() => {
//   const fetchAuctions = async () => {
//     try {
//       const res = await axios.get("http://localhost:3000/api/domains/getdomains");
//       setAuctions(res.data);
//     } catch (err) {
//       console.error("Failed to fetch domains:", err);
//     }
//   };

//   const fetchBiddingHistory = async () => {
//     try {
//       const sellerId = userId; 
//       console.log(`Fetching bidding history for seller ID: ${sellerId}`);
      
//       if (!sellerId) return;

//       const res = await axios.get(`http://localhost:3000/api/domains/biddingHistory/${sellerId}`);
//       console.log("Fetched bidding history:", res.data);
      
//       setBiddingHistory(res.data);
//     } catch (err) {
//       console.error("Failed to fetch bidding history:", err);
//     }
//   };

//   fetchAuctions();
//   fetchBiddingHistory();
// }, []);

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">Domain Auctions</h2>
//           <p className="text-gray-500">Browse and bid on premium domains</p>
//         </div>
//         <Button onClick={() => navigate("/list-domain")}>
//           List a Domain
//         </Button>
//       </div>

//       {/* LIVE AUCTIONS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         {auctions.map(auction => (
//           <div key={auction.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all">
//             <div className="bg-gray-50 rounded-lg mb-4 p-4">
//               <h3 className="text-xl font-bold text-center text-gray-800">{auction.domain_name}</h3>
//             </div>
//             <div className="space-y-3">
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Current Bid</span>
//                 <span className="font-medium">${auction.current_bid}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Bids</span>
//                 <span className="font-medium">{auction.bids}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Ends In</span>
//                 <span className="font-medium">{auction.time_left}</span>
//               </div>
//               <div className="flex justify-between items-center pt-2">
//                 <span className={`text-sm px-2.5 py-0.5 rounded-full ${
//                   auction.time_left.includes("d")
//                     ? 'bg-green-100 text-green-800'
//                     : 'bg-gray-100 text-gray-800'
//                 }`}>
//                   {auction.time_left.includes("d") ? "Active" : "Ended"}
//                 </span>
//                 <Button variant="outline" size="sm">
//                   {auction.time_left.includes("d") ? "Place Bid" : "View"}
//                 </Button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* BIDDING HISTORY */}
//       <h3 className="font-medium text-lg text-gray-800 mb-4">Recent Bidding History</h3>
//       <div className="overflow-x-auto rounded-lg border border-gray-200">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Domain</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bidder</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bid Amount</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Time </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {biddingHistory.map((bid, i) => (
//               <tr key={i} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 font-medium text-gray-900">{bid.domain_name}</td>
//                 <td className="px-6 py-4 text-gray-800">{bid.bidder_name}</td>
//                 <td className="px-6 py-4 text-green-700 font-semibold">${bid.bid_amount}</td>
//                 <td className="px-6 py-4 text-gray-500">
//                   {new Date(bid.bid_time).toLocaleString()}
//                 </td>
//                 <td className='border-2 bg-green-400 text-White text-center'> <Button>Confirm Bid  </Button></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DomainAuctionSection;
