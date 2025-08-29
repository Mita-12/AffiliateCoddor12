// import React, { useState } from 'react';

// const KeywordPage = () => {
//   // Sample campaign data
//   const campaigns = [
//     { id: 1, name: 'Summer Sale 2023' },
//     { id: 2, name: 'Winter Collection' },
//     { id: 3, name: 'Back to School' },
//     { id: 4, name: 'Black Friday' },
//   ];

//   // Sample initial keyword data
//   const initialKeywords = [
//     { id: 1, keyword: 'buy shoes online', impression: 1250, bid: 1.25, click: 85, conversion: 12 },
//     { id: 2, keyword: 'discount sneakers', impression: 980, bid: 0.95, click: 64, conversion: 8 },
//     { id: 3, keyword: 'running shoes sale', impression: 2100, bid: 1.50, click: 120, conversion: 18 },
//     { id: 4, keyword: 'best athletic shoes', impression: 750, bid: 1.10, click: 45, conversion: 6 },
//   ];

//   const [selectedCampaign, setSelectedCampaign] = useState('');
//   const [keywords, setKeywords] = useState(initialKeywords);
//   const [newKeyword, setNewKeyword] = useState('');
//   const [newBid, setNewBid] = useState('');
//   const [editingId, setEditingId] = useState(null);
//   const [editBidValue, setEditBidValue] = useState('');

//   const handleCampaignChange = (e) => {
//     setSelectedCampaign(e.target.value);
//     // Here you would typically fetch keywords for the selected campaign
//   };

//   const handleDeleteKeyword = (id) => {
//     setKeywords(keywords.filter(keyword => keyword.id !== id));
//   };

//   const handleBidEdit = (keyword) => {
//     setEditingId(keyword.id);
//     setEditBidValue(keyword.bid);
//   };

//   const handleBidChange = (e) => {
//     setEditBidValue(e.target.value);
//   };

//   const handleBidSave = (id) => {
//     const newBidValue = parseFloat(editBidValue);
//     const keyword = keywords.find(k => k.id === id);
    
//     if (newBidValue < keyword.bid) {
//       alert("New bid cannot be less than current bid!");
//       return;
//     }

//     setKeywords(keywords.map(keyword => 
//       keyword.id === id ? { ...keyword, bid: newBidValue } : keyword
//     ));
//     setEditingId(null);
//   };

//   const handleAddKeyword = () => {
//     if (!newKeyword.trim() || !newBid) {
//       alert("Please enter both keyword and bid");
//       return;
//     }

//     const bidValue = parseFloat(newBid);
//     if (isNaN(bidValue)) {
//       alert("Please enter a valid bid amount");
//       return;
//     }

//     const newKeywordObj = {
//       id: keywords.length + 1,
//       keyword: newKeyword.trim(),
//       impression: 0,
//       bid: bidValue,
//       click: 0,
//       conversion: 0
//     };

//     setKeywords([...keywords, newKeywordObj]);
//     setNewKeyword('');
//     setNewBid('');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-6">Keyword Management</h1>
      
//       {/* Campaign Dropdown */}
//       <div className="mb-6">
//         <label htmlFor="campaign" className="block text-sm font-medium text-gray-700 mb-2">
//           Select Campaign
//         </label>
//         <select
//           id="campaign"
//           value={selectedCampaign}
//           onChange={handleCampaignChange}
//           className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//         >
//           <option value="">-- Select a Campaign --</option>
//           {campaigns.map(campaign => (
//             <option key={campaign.id} value={campaign.id}>
//               {campaign.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Add New Keyword Section */}
//       <div className="mb-6 p-4 bg-gray-50 rounded-md">
//         <h2 className="text-lg font-medium mb-3">Add New Keyword</h2>
//         <div className="flex flex-wrap gap-4">
//           <div className="flex-1 min-w-[200px]">
//             <label htmlFor="newKeyword" className="block text-sm font-medium text-gray-700 mb-1">
//               Keyword
//             </label>
//             <input
//               type="text"
//               id="newKeyword"
//               value={newKeyword}
//               onChange={(e) => setNewKeyword(e.target.value)}
//               className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//               placeholder="Enter keyword"
//             />
//           </div>
//           <div className="flex-1 min-w-[150px]">
//             <label htmlFor="newBid" className="block text-sm font-medium text-gray-700 mb-1">
//               Bid Amount ($)
//             </label>
//             <input
//               type="number"
//               id="newBid"
//               value={newBid}
//               onChange={(e) => setNewBid(e.target.value)}
//               min="0.01"
//               step="0.01"
//               className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//               placeholder="0.00"
//             />
//           </div>
//           <div className="self-end">
//             <button
//               onClick={handleAddKeyword}
//               className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
//             >
//               Add Keyword
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Keywords Table */}
//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white border border-gray-200">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="py-3 px-4 border-b text-left">Keyword</th>
//               <th className="py-3 px-4 border-b text-left">Action</th>
//               <th className="py-3 px-4 border-b text-left">Impression</th>
//               <th className="py-3 px-4 border-b text-left">Bid ($)</th>
//               <th className="py-3 px-4 border-b text-left">Click</th>
//               <th className="py-3 px-4 border-b text-left">Conversion</th>
//             </tr>
//           </thead>
//           <tbody>
//             {keywords.map(keyword => (
//               <tr key={keyword.id} className="hover:bg-gray-50">
//                 <td className="py-3 px-4 border-b">{keyword.keyword}</td>
//                 <td className="py-3 px-4 border-b space-x-2">
//                   <button 
//                     onClick={() => handleDeleteKeyword(keyword.id)}
//                     className="text-red-600 hover:text-red-800 text-sm font-medium"
//                   >
//                     Delete
//                   </button>
//                 </td>
//                 <td className="py-3 px-4 border-b">{keyword.impression.toLocaleString()}</td>
//                 <td className="py-3 px-4 border-b">
//                   {editingId === keyword.id ? (
//                     <div className="flex items-center gap-2">
//                       <input
//                         type="number"
//                         value={editBidValue}
//                         onChange={handleBidChange}
//                         min={keyword.bid}
//                         step="0.01"
//                         className="w-20 px-2 py-1 border border-gray-300 rounded"
//                       />
//                       <button 
//                         onClick={() => handleBidSave(keyword.id)}
//                         className="text-sm bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
//                       >
//                         Save
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="flex items-center gap-2">
//                       ${keyword.bid.toFixed(2)}
//                       <button 
//                         onClick={() => handleBidEdit(keyword)}
//                         className="text-sm text-blue-600 hover:text-blue-800"
//                       >
//                         Edit
//                       </button>
//                     </div>
//                   )}
//                 </td>
//                 <td className="py-3 px-4 border-b">{keyword.click}</td>
//                 <td className="py-3 px-4 border-b">{keyword.conversion}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default KeywordPage;


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';

const KeywordPage = ({ sellerId }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [keywords, setKeywords] = useState([]);
  const [newKeyword, setNewKeyword] = useState('');
  const [newBid, setNewBid] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editBidValue, setEditBidValue] = useState('');



useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/campaigns/${sellerId}`);
        setCampaigns(res.data.campaigns); // res.data MUST have `campaigns` array
        console.log(campaigns);
        
      } catch (err) {
        console.error(err);
        toast.error('Failed to load campaigns');
      }
    };
 fetchCampaigns();
  }, [sellerId]);

  // Fetch keywords when campaign changes
  useEffect(() => {
    if (!selectedCampaign) return;

    const fetchKeywords = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/keywords/campaign/${selectedCampaign}`);
        setKeywords(res.data.keywords);
        console.log(res.data.keywords);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load keywords');
      }
    };
    fetchKeywords();
  }, [selectedCampaign]);

  const handleCampaignChange = (e) => {
    setSelectedCampaign(e.target.value);
    setKeywords([]); // Clear previous
  };

  const handleAddKeyword = async () => {
    if (!newKeyword.trim() || !newBid || !selectedCampaign) {
      toast.warning('Fill keyword, bid, and select a campaign');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/keywords/add', {
        campaignId: selectedCampaign,
        keyword: newKeyword.trim(),
        bid: parseFloat(newBid)
      });

      setKeywords([...keywords, {
        id: res.data.keywordId,
        keyword: newKeyword,
        bid: parseFloat(newBid),
        impression: 0,
        click: 0,
        conversion: 0
      }]);

      setNewKeyword('');
      setNewBid('');
      toast.success('Keyword added');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add keyword');
    }
  };

  const handleDeleteKeyword = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/keywords/delete/${id}`);
      setKeywords(keywords.filter(k => k.id !== id));
      toast.success('Keyword deleted');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete keyword');
    }
  };

  const handleBidEdit = (keyword) => {
    setEditingId(keyword.id);
    setEditBidValue(keyword.bid);
  };

  const handleBidSave = async (id) => {
    const newBid = parseFloat(editBidValue);
    const keyword = keywords.find(k => k.id === id);

    if (newBid < keyword.bid) {
      toast.warning('New bid cannot be lower than current bid');
      return;
    }

    try {
      await axios.put(`http://localhost:3000/api/keywords/update-bid/${id}`, { bid: newBid });
      setKeywords(keywords.map(k => k.id === id ? { ...k, bid: newBid } : k));
      setEditingId(null);
      toast.success('Bid updated');
    } catch (err) {
      console.error(err);
      toast.error('Failed to update bid');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Keyword Management</h1>

      {/* Campaign Select */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Select Campaign</label>
        <select
          value={selectedCampaign}
          onChange={handleCampaignChange}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="">-- Select a Campaign --</option>
          {campaigns.map(c => (
            <option key={c.id} value={c.id}>{c.campaignName}</option>
          ))}
        </select>
      </div>

      {/* Add New Keyword */}
      <div className="mb-6 p-4 bg-gray-50 rounded-md">
        <h2 className="text-lg font-medium mb-3">Add New Keyword</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1">
            <label className="block mb-1">Keyword</label>
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              placeholder="Enter keyword"
            />
          </div>
          <div className="flex-1">
            <label className="block mb-1">Bid ($)</label>
            <input
              type="number"
              value={newBid}
              onChange={(e) => setNewBid(e.target.value)}
              min="0.01"
              step="0.01"
              className="w-full px-3 py-2 border rounded"
              placeholder="0.00"
            />
          </div>
          <div className="self-end">
            <button
              onClick={handleAddKeyword}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Add Keyword
            </button>
          </div>
        </div>
      </div>

      {/* Keywords Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">Keyword</th>
              <th className="py-2 px-4 border">Action</th>
              <th className="py-2 px-4 border">Impression</th>
              <th className="py-2 px-4 border">Bid ($)</th>
              <th className="py-2 px-4 border">Click</th>
              <th className="py-2 px-4 border">Conversion</th>
            </tr>
          </thead>
          <tbody>
            {keywords.map(k => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{k.keyword}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleDeleteKeyword(k.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </td>
                <td className="border px-4 py-2">{k.impression}</td>
                <td className="border px-4 py-2">
                  {editingId === k.id ? (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={editBidValue}
                        onChange={(e) => setEditBidValue(e.target.value)}
                        className="w-20 px-2 py-1 border rounded"
                      />
                      <button
                        onClick={() => handleBidSave(k.id)}
                        className="text-sm bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      ${parseFloat(k.bid).toFixed(2)}
                      <button
                        onClick={() => handleBidEdit(k)}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                </td>
                <td className="border px-4 py-2">{k.click}</td>
                <td className="border px-4 py-2">{k.conversion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KeywordPage;
