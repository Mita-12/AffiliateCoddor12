// // Campaigns.js
// import React, { useState, useEffect } from 'react';
// import {
//   MdDelete,
//   MdVisibility,
//   MdPerson,
//   MdCategory,
//   MdShoppingBasket,
//   MdClose,
//   MdArrowBack,
//   MdCheck
// } from 'react-icons/md';
// import { Link, useNavigate } from 'react-router-dom';
// import Sidebar from '../../Affiliate/Sidebar';

// const Campaigns = () => {
//   const [showUserDropdown, setShowUserDropdown] = useState(false);
//   const [selectedUsers, setSelectedUsers] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [selectedProduct, setSelectedProduct] = useState('');
//   const [campaigns, setCampaigns] = useState(() => {
//     const savedCampaigns = localStorage.getItem('campaigns');
//     return savedCampaigns ? JSON.parse(savedCampaigns) : [];
//   });
//   const [filteredCampaigns, setFilteredCampaigns] = useState([]);

//   const navigate = useNavigate();

//   useEffect(() => {
//     localStorage.setItem('campaigns', JSON.stringify(campaigns));
//     // Apply filters whenever campaigns, selectedUsers, selectedCategory, or selectedProduct change
//     filterCampaigns();
//   }, [campaigns, selectedUsers, selectedCategory, selectedProduct]);

//   const users = [
//     { id: 1, name: 'John Doe', campaigns: 5 },
//     { id: 2, name: 'Jane Smith', campaigns: 8 },
//     { id: 3, name: 'Bob Johnson', campaigns: 3 },
//     { id: 4, name: 'Alice Williams', campaigns: 12 },
//   ];

//   const categories = [
//     { id: 'electronics', name: 'Electronics' },
//     { id: 'fashion', name: 'Fashion' },
//     { id: 'home', name: 'Home & Kitchen' },
//     { id: 'beauty', name: 'Beauty & Health' },
//   ];

//   const products = [
//     { id: 1, name: 'Smartphone X', category: 'electronics' },
//     { id: 2, name: 'Laptop Pro', category: 'electronics' },
//     { id: 3, name: 'Summer Dress', category: 'fashion' },
//     { id: 4, name: 'Leather Jacket', category: 'fashion' },
//     { id: 5, name: 'Coffee Maker', category: 'home' },
//     { id: 6, name: 'Blender', category: 'home' },
//     { id: 7, name: 'Perfume Set', category: 'beauty' },
//     { id: 8, name: 'Skincare Kit', category: 'beauty' },
//   ];

//   const [filteredProducts, setFilteredProducts] = useState([]);

//   useEffect(() => {
//     if (selectedCategory) {
//       setFilteredProducts(products.filter(p => p.category === selectedCategory));
//     } else {
//       setFilteredProducts([]);
//     }
//     setSelectedProduct('');
//   }, [selectedCategory]);

//   // Filter campaigns based on selected criteria
//   const filterCampaigns = () => {
//     let filtered = [...campaigns];

//     // Filter by selected users
//     if (selectedUsers.length > 0) {
//       filtered = filtered.filter(campaign => 
//         selectedUsers.includes(campaign.userId || 1)
//       );
//     }

//     // Filter by selected category
//     if (selectedCategory) {
//       filtered = filtered.filter(campaign => 
//         campaign.category === selectedCategory
//       );
//     }

//     // Filter by selected product
//     if (selectedProduct) {
//       filtered = filtered.filter(campaign => 
//         campaign.productId == selectedProduct
//       );
//     }

//     setFilteredCampaigns(filtered);
//   };

//   const toggleUserSelection = (userId) => {
//     if (selectedUsers.includes(userId)) {
//       setSelectedUsers(selectedUsers.filter(id => id !== userId));
//     } else {
//       setSelectedUsers([...selectedUsers, userId]);
//     }
//   };

//   const toggleAllUsers = () => {
//     if (selectedUsers.length === users.length) {
//       setSelectedUsers([]);
//     } else {
//       setSelectedUsers(users.map(user => user.id));
//     }
//   };

//   const handleDelete = (id) => {
//     if (window.confirm('Are you sure you want to delete this campaign?')) {
//       setCampaigns(campaigns.filter(c => c.id !== id));

//       // Also remove associated keywords
//       const keywords = JSON.parse(localStorage.getItem('keywords')) || [];
//       const updatedKeywords = keywords.filter(kw => kw.campaignId !== id);
//       localStorage.setItem('keywords', JSON.stringify(updatedKeywords));
//     }
//   };

//   const editCampaign = (campaignId) => {
//     navigate(`/createcampaign/${campaignId}`);
//   };

//   // Get user names for display
//   const getUserNames = () => {
//     return selectedUsers.map(id => {
//       const user = users.find(u => u.id === id);
//       return user ? user.name : '';
//     }).join(', ');
//   };

//   // Get category name by ID
//   const getCategoryName = (id) => {
//     const category = categories.find(c => c.id === id);
//     return category ? category.name : '';
//   };

//   // Get product name by ID
//   const getProductName = (id) => {
//     const product = products.find(p => p.id == id); // Loose equality for string/number
//     return product ? product.name : '';
//   };

//   // Get user name by ID for table
//   const getUserNameById = (userId) => {
//     const user = users.find(u => u.id === userId);
//     return user ? user.name : 'Unknown';
//   };

//   return (
//     <div className="flex bg-slate-100">
//       <Sidebar />
//       <div className="p-6 bg-gray-50 min-h-screen w-full ml-55">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Campaign Management</h1>
//               <p className="text-gray-600 mt-2">
//                 Manage your advertising campaigns
//               </p>
//             </div>
//             <Link
//               to="/affiliate/createcampaign"
//               className="mt-4 md:mt-0 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-all"
//             >
//               Create New Campaign
//             </Link>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
//             <h2 className="text-xl font-semibold text-gray-800 mb-6">Filter Campaigns</h2>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {/* Target Users */}
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Users
//                 </label>
//                 <div className="relative">
//                   <button
//                     type="button"
//                     onClick={() => setShowUserDropdown(!showUserDropdown)}
//                     className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
//                   >
//                     <div className="flex flex-wrap items-center gap-2 min-h-[24px] w-full">
//                       {selectedUsers.length === 0 ? (
//                         <div className="flex items-center gap-2">
//                           <MdPerson className="text-gray-500" />
//                           <span className="truncate">Select users</span>
//                         </div>
//                       ) : (
//                         selectedUsers.map(userId => {
//                           const user = users.find(u => u.id === userId);
//                           return (
//                             <div 
//                               key={userId}
//                               className="flex items-center bg-indigo-100 text-indigo-800 rounded-full px-3 py-1 text-sm"
//                             >
//                               {user.name}
//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   toggleUserSelection(userId);
//                                 }}
//                                 className="ml-2 text-indigo-600 hover:text-indigo-900"
//                               >
//                                 <MdClose size={14} />
//                               </button>
//                             </div>
//                           );
//                         })
//                       )}
//                     </div>
//                     <svg
//                       className={`w-5 h-5 text-gray-500 transition-transform ${showUserDropdown ? 'transform rotate-180' : ''}`}
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </svg>
//                   </button>

//                   {showUserDropdown && (
//                     <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-lg border border-gray-200 max-h-60 overflow-y-auto">
//                       <div className="p-2 border-b border-gray-100">
//                         <label className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
//                           <input
//                             type="checkbox"
//                             checked={selectedUsers.length === users.length}
//                             onChange={toggleAllUsers}
//                             className="mr-2 h-4 w-4 text-indigo-600 rounded"
//                           />
//                           <span className="text-gray-700 font-medium">Select All</span>
//                         </label>
//                       </div>
//                       <div className="divide-y divide-gray-100">
//                         {users.map(user => (
//                           <label
//                             key={user.id}
//                             className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
//                           >
//                             <input
//                               type="checkbox"
//                               checked={selectedUsers.includes(user.id)}
//                               onChange={() => toggleUserSelection(user.id)}
//                               className="mr-3 h-4 w-4 text-indigo-600 rounded"
//                             />
//                             <div className="flex-1">
//                               <p className="text-gray-800 font-medium">{user.name}</p>
//                               <p className="text-xs text-gray-500">{user.campaigns} campaigns</p>
//                             </div>
//                             {selectedUsers.includes(user.id) && (
//                               <MdCheck className="text-indigo-600" />
//                             )}
//                           </label>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Category */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Category
//                 </label>
//                 <div className="relative">
//                   {selectedCategory ? (
//                     <button
//                       type="button"
//                       className="flex items-center bg-indigo-100 text-indigo-800 rounded-lg px-4 py-3 w-full"
//                     >
//                       <div className="flex items-center gap-2">
//                         <MdCategory className="text-gray-500" />
//                         <span>{getCategoryName(selectedCategory)}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setSelectedCategory('')}
//                         className="ml-2 text-indigo-600 hover:text-indigo-900"
//                       >
//                         <MdClose size={18} />
//                       </button>
//                     </button>
//                   ) : (
//                     <div className="relative">
//                       <select
//                         value={selectedCategory}
//                         onChange={(e) => setSelectedCategory(e.target.value)}
//                         className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                         required
//                       >
//                         <option value="">Select category</option>
//                         {categories.map(category => (
//                           <option key={category.id} value={category.id}>
//                             {category.name}
//                           </option>
//                         ))}
//                       </select>
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <MdCategory className="text-gray-500" />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Product */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Product
//                 </label>
//                 <div className="flex gap-2">
//                   {selectedProduct ? (
//                     <button
//                       type="button"
//                       className="flex items-center bg-indigo-100 text-indigo-800 rounded-lg px-4 py-3 w-full"
//                     >
//                       <div className="flex items-center gap-2">
//                         <MdShoppingBasket className="text-gray-500" />
//                         <span>{getProductName(selectedProduct)}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setSelectedProduct('')}
//                         className="ml-2 text-indigo-600 hover:text-indigo-900"
//                       >
//                         <MdClose size={18} />
//                       </button>
//                     </button>
//                   ) : (
//                     <div className="relative flex-1">
//                       <select
//                         value={selectedProduct}
//                         onChange={(e) => setSelectedProduct(e.target.value)}
//                         disabled={!selectedCategory}
//                         className={`w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${!selectedCategory ? 'opacity-50 cursor-not-allowed' : ''
//                           }`}
//                         required
//                       >
//                         <option value="">Select product</option>
//                         {filteredProducts.map(product => (
//                           <option key={product.id} value={product.id}>
//                             {product.name}
//                           </option>
//                         ))}
//                       </select>
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <MdShoppingBasket className="text-gray-500" />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//             <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
//               <h2 className="text-lg font-semibold text-gray-800">Campaign History</h2>
//               <p className="text-sm text-gray-500">
//                 Showing {filteredCampaigns.length} campaign(s)
//                 {selectedUsers.length > 0 && ` for ${selectedUsers.length} selected user(s)`}
//                 {selectedCategory && ` in ${getCategoryName(selectedCategory)} category`}
//                 {selectedProduct && ` for ${getProductName(selectedProduct)} product`}
//               </p>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       SL No
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       User
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Campaign Name
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Daily Budget
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Bid Price
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {filteredCampaigns.map((campaign, index) => (
//                     <tr key={campaign.id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         {index + 1}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {getUserNameById(campaign.userId || 1)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         {campaign.name}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         ${campaign.dailyBudget.toFixed(2)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         ${campaign.bidPrice.toFixed(2)}
//                       </td>

//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center gap-3">

//                         <button
//                           onClick={() => editCampaign(campaign.id)}
//                           className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
//                         >
//                           <MdVisibility size={16} /> Edit
//                         </button>
//                         <button
//                           onClick={() => handleDelete(campaign.id)}
//                           className="text-red-600 hover:text-red-900 flex items-center gap-1"
//                         >
//                           <MdDelete size={16} /> Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Campaigns;



// import React, { useState, useEffect } from 'react';
// import {
//   MdDelete,
//   MdVisibility,
//   MdPerson,
//   MdCategory,
//   MdShoppingBasket,
//   MdClose,
//   MdArrowBack,
//   MdCheck,
//   MdEdit
// } from 'react-icons/md';
// import { Link, useNavigate } from 'react-router-dom';
// import Sidebar from '../../Affiliate/Sidebar';

// const Campaigns = () => {
//   const [showUserDropdown, setShowUserDropdown] = useState(false);
//   const [selectedUsers, setSelectedUsers] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [selectedProduct, setSelectedProduct] = useState('');
//   const [campaigns, setCampaigns] = useState(() => {
//     const savedCampaigns = localStorage.getItem('campaigns');
//     return savedCampaigns ? JSON.parse(savedCampaigns) : [];
//   });
//   const [filteredCampaigns, setFilteredCampaigns] = useState([]);

//   const navigate = useNavigate();

//   useEffect(() => {
//     localStorage.setItem('campaigns', JSON.stringify(campaigns));
//     filterCampaigns();
//   }, [campaigns, selectedUsers, selectedCategory, selectedProduct]);

//   const users = [
//     { id: 1, name: 'John Doe', campaigns: 5 },
//     { id: 2, name: 'Jane Smith', campaigns: 8 },
//     { id: 3, name: 'Bob Johnson', campaigns: 3 },
//     { id: 4, name: 'Alice Williams', campaigns: 12 },
//   ];

//   const categories = [
//     { id: 'electronics', name: 'Electronics' },
//     { id: 'fashion', name: 'Fashion' },
//     { id: 'home', name: 'Home & Kitchen' },
//     { id: 'beauty', name: 'Beauty & Health' },
//   ];

//   const products = [
//     { id: 1, name: 'Smartphone X', category: 'electronics' },
//     { id: 2, name: 'Laptop Pro', category: 'electronics' },
//     { id: 3, name: 'Summer Dress', category: 'fashion' },
//     { id: 4, name: 'Leather Jacket', category: 'fashion' },
//     { id: 5, name: 'Coffee Maker', category: 'home' },
//     { id: 6, name: 'Blender', category: 'home' },
//     { id: 7, name: 'Perfume Set', category: 'beauty' },
//     { id: 8, name: 'Skincare Kit', category: 'beauty' },
//   ];

//   const [filteredProducts, setFilteredProducts] = useState([]);

//   useEffect(() => {
//     if (selectedCategory) {
//       setFilteredProducts(products.filter(p => p.category === selectedCategory));
//     } else {
//       setFilteredProducts([]);
//     }
//     setSelectedProduct('');
//   }, [selectedCategory]);

//   const filterCampaigns = () => {
//     let filtered = [...campaigns];

//     if (selectedUsers.length > 0) {
//       filtered = filtered.filter(campaign => 
//         selectedUsers.includes(campaign.userId || 1)
//       );
//     }

//     if (selectedCategory) {
//       filtered = filtered.filter(campaign => 
//         campaign.category === selectedCategory
//       );
//     }

//     if (selectedProduct) {
//       filtered = filtered.filter(campaign => 
//         campaign.productId == selectedProduct
//       );
//     }

//     setFilteredCampaigns(filtered);
//   };

//   const toggleUserSelection = (userId) => {
//     if (selectedUsers.includes(userId)) {
//       setSelectedUsers(selectedUsers.filter(id => id !== userId));
//     } else {
//       setSelectedUsers([...selectedUsers, userId]);
//     }
//   };

//   const toggleAllUsers = () => {
//     if (selectedUsers.length === users.length) {
//       setSelectedUsers([]);
//     } else {
//       setSelectedUsers(users.map(user => user.id));
//     }
//   };

//   const handleDelete = (id) => {
//     if (window.confirm('Are you sure you want to delete this campaign?')) {
//       setCampaigns(campaigns.filter(c => c.id !== id));

//       const keywords = JSON.parse(localStorage.getItem('keywords')) || [];
//       const updatedKeywords = keywords.filter(kw => kw.campaignId !== id);
//       localStorage.setItem('keywords', JSON.stringify(updatedKeywords));
//     }
//   };

//   const editCampaign = (campaignId) => {
//     navigate(`/affiliate/createcampaign/${campaignId}`);
//   };

//   const getCategoryName = (id) => {
//     const category = categories.find(c => c.id === id);
//     return category ? category.name : '';
//   };

//   const getProductName = (id) => {
//     const product = products.find(p => p.id == id);
//     return product ? product.name : '';
//   };

//   const getUserNameById = (userId) => {
//     const user = users.find(u => u.id === userId);
//     return user ? user.name : 'Unknown';
//   };

//   return (
//     <div className="flex bg-slate-100">
//       <Sidebar />
//       <div className="p-6 bg-gray-50 min-h-screen w-full ml-55">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Campaign Management</h1>
//               <p className="text-gray-600 mt-2">
//                 Manage your advertising campaigns
//               </p>
//             </div>
//             <Link
//               to="/affiliate/createcampaign"
//               className="mt-4 md:mt-0 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-all"
//             >
//               Create New Campaign
//             </Link>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
//             <h2 className="text-xl font-semibold text-gray-800 mb-6">Filter Campaigns</h2>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Users
//                 </label>
//                 <div className="relative">
//                   <button
//                     type="button"
//                     onClick={() => setShowUserDropdown(!showUserDropdown)}
//                     className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
//                   >
//                     <div className="flex flex-wrap items-center gap-2 min-h-[24px] w-full">
//                       {selectedUsers.length === 0 ? (
//                         <div className="flex items-center gap-2">
//                           <MdPerson className="text-gray-500" />
//                           <span className="truncate">Select users</span>
//                         </div>
//                       ) : (
//                         selectedUsers.map(userId => {
//                           const user = users.find(u => u.id === userId);
//                           return (
//                             <div 
//                               key={userId}
//                               className="flex items-center bg-indigo-100 text-indigo-800 rounded-full px-3 py-1 text-sm"
//                             >
//                               {user.name}
//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   toggleUserSelection(userId);
//                                 }}
//                                 className="ml-2 text-indigo-600 hover:text-indigo-900"
//                               >
//                                 <MdClose size={14} />
//                               </button>
//                             </div>
//                           );
//                         })
//                       )}
//                     </div>
//                     <svg
//                       className={`w-5 h-5 text-gray-500 transition-transform ${showUserDropdown ? 'transform rotate-180' : ''}`}
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </svg>
//                   </button>

//                   {showUserDropdown && (
//                     <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-lg border border-gray-200 max-h-60 overflow-y-auto">
//                       <div className="p-2 border-b border-gray-100">
//                         <label className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
//                           <input
//                             type="checkbox"
//                             checked={selectedUsers.length === users.length}
//                             onChange={toggleAllUsers}
//                             className="mr-2 h-4 w-4 text-indigo-600 rounded"
//                           />
//                           <span className="text-gray-700 font-medium">Select All</span>
//                         </label>
//                       </div>
//                       <div className="divide-y divide-gray-100">
//                         {users.map(user => (
//                           <label
//                             key={user.id}
//                             className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
//                           >
//                             <input
//                               type="checkbox"
//                               checked={selectedUsers.includes(user.id)}
//                               onChange={() => toggleUserSelection(user.id)}
//                               className="mr-3 h-4 w-4 text-indigo-600 rounded"
//                             />
//                             <div className="flex-1">
//                               <p className="text-gray-800 font-medium">{user.name}</p>
//                               <p className="text-xs text-gray-500">{user.campaigns} campaigns</p>
//                             </div>
//                             {selectedUsers.includes(user.id) && (
//                               <MdCheck className="text-indigo-600" />
//                             )}
//                           </label>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Category
//                 </label>
//                 <div className="relative">
//                   {selectedCategory ? (
//                     <button
//                       type="button"
//                       className="flex items-center bg-indigo-100 text-indigo-800 rounded-lg px-4 py-3 w-full"
//                     >
//                       <div className="flex items-center gap-2">
//                         <MdCategory className="text-gray-500" />
//                         <span>{getCategoryName(selectedCategory)}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setSelectedCategory('')}
//                         className="ml-2 text-indigo-600 hover:text-indigo-900"
//                       >
//                         <MdClose size={18} />
//                       </button>
//                     </button>
//                   ) : (
//                     <div className="relative">
//                       <select
//                         value={selectedCategory}
//                         onChange={(e) => setSelectedCategory(e.target.value)}
//                         className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                         required
//                       >
//                         <option value="">Select category</option>
//                         {categories.map(category => (
//                           <option key={category.id} value={category.id}>
//                             {category.name}
//                           </option>
//                         ))}
//                       </select>
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <MdCategory className="text-gray-500" />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Product
//                 </label>
//                 <div className="flex gap-2">
//                   {selectedProduct ? (
//                     <button
//                       type="button"
//                       className="flex items-center bg-indigo-100 text-indigo-800 rounded-lg px-4 py-3 w-full"
//                     >
//                       <div className="flex items-center gap-2">
//                         <MdShoppingBasket className="text-gray-500" />
//                         <span>{getProductName(selectedProduct)}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setSelectedProduct('')}
//                         className="ml-2 text-indigo-600 hover:text-indigo-900"
//                       >
//                         <MdClose size={18} />
//                       </button>
//                     </button>
//                   ) : (
//                     <div className="relative flex-1">
//                       <select
//                         value={selectedProduct}
//                         onChange={(e) => setSelectedProduct(e.target.value)}
//                         disabled={!selectedCategory}
//                         className={`w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${!selectedCategory ? 'opacity-50 cursor-not-allowed' : ''
//                           }`}
//                         required
//                       >
//                         <option value="">Select product</option>
//                         {filteredProducts.map(product => (
//                           <option key={product.id} value={product.id}>
//                             {product.name}
//                           </option>
//                         ))}
//                       </select>
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <MdShoppingBasket className="text-gray-500" />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//             <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
//               <h2 className="text-lg font-semibold text-gray-800">Campaign History</h2>
//               <p className="text-sm text-gray-500">
//                 Showing {filteredCampaigns.length} campaign(s)
//                 {selectedUsers.length > 0 && ` for ${selectedUsers.length} selected user(s)`}
//                 {selectedCategory && ` in ${getCategoryName(selectedCategory)} category`}
//                 {selectedProduct && ` for ${getProductName(selectedProduct)} product`}
//               </p>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       SL No
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       User
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Campaign Name
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Daily Budget
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Bid Price
//                     </th>
//                     <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {filteredCampaigns.map((campaign, index) => (
//                     <tr key={campaign.id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         {index + 1}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {getUserNameById(campaign.userId || 1)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         {campaign.name}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         ${campaign.dailyBudget.toFixed(2)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         ${campaign.bidPrice.toFixed(2)}
//                       </td>

//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center gap-3">

//                         <button
//                           onClick={() => editCampaign(campaign.id)}
//                           className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
//                         >
//                           <MdEdit size={16} /> Edit
//                         </button>
//                         <button
//                           onClick={() => handleDelete(campaign.id)}
//                           className="text-red-600 hover:text-red-900 flex items-center gap-1"
//                         >
//                           <MdDelete size={16} /> Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Campaigns;

// import { useState } from "react";
// import { MdArrowDropDown } from "react-icons/md";
// import { Link } from "react-router-dom";


// export default function AdCampaigns() {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [openMenu, setOpenMenu] = useState(null);

//   const [campaigns, setCampaigns] = useState([
//     { id: 19, name: "qweett", user: "John", budget: 100, status: false },
//     { id: 18, name: "ASg", user: "Alice", budget: 101, status: false },
//     { id: 17, name: "ABCD", user: "Michael", budget: 1011, status: false },
//     { id: 14, name: "errr", user: "Sarah", budget: 101, status: false },
//     { id: 13, name: "qweqwde", user: "David", budget: 101, status: false },
//     { id: 12, name: "aaaa", user: "Emma", budget: 101, status: false },
//   ]);

//   const pageSize = 6;

//   const filtered = campaigns.filter((c) =>
//     c.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

//   const toggleStatus = (id) => {
//     setCampaigns((prev) =>
//       prev.map((c) =>
//         c.id === id ? { ...c, status: !c.status } : c
//       )
//     );
//   };

//   const handleMenuToggle = (id) => {
//     setOpenMenu(openMenu === id ? null : id);
//   };

//   const handleEdit = (id) => {
//     alert(`Edit campaign with ID: ${id}`);
//     setOpenMenu(null);
//   };

//   const handleDuplicate = (id) => {
//     setCampaigns((prev) => {
//       const campaign = prev.find((c) => c.id === id);
//       const newCampaign = { ...campaign, id: Date.now() }; // unique ID
//       return [newCampaign, ...prev];
//     });
//     setOpenMenu(null);
//   };

//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this campaign?")) {
//       setCampaigns((prev) => prev.filter((c) => c.id !== id));
//     }
//     setOpenMenu(null);
//   };

//   return (
//     <div className="p-6 ml-55">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold">Ad Campaigns</h2>
//         <div className="flex items-center gap-3">
//           <input
//             type="text"
//             placeholder="Search campaigns..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="px-4 py-2 border rounded-lg text-sm w-64 focus:ring-2 focus:ring-indigo-500"
//           />
//           <button 
//           className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
//             + Create
//           </button>
//           <button className="border px-4 py-2 rounded-lg hover:bg-gray-100">
//             Filters
//           </button>

//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-3 mb-4">
//         <button className="px-4 py-2 text-sm rounded-md bg-indigo-100 text-indigo-700">
//           All Ads
//         </button>
//         <button className="px-4 py-2 text-sm rounded-md border hover:bg-gray-100">
//           Active
//         </button>
//         <button className="px-4 py-2 text-sm rounded-md border hover:bg-gray-100">
//           Review
//         </button>
//       </div>

//       {/* Table */}
//       <div className="bg-white border rounded-lg shadow-sm">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-50 border-b">
//             <tr className="text-left text-gray-600">
//               <th className="px-4 py-3">
//                 <input type="checkbox" />
//               </th>
//               <th className="px-4 py-3">Campaign</th>
//               <th className="px-4 py-3">User</th>
//               <th className="px-4 py-3">Status</th>
//               <th className="px-4 py-3">Daily Budget</th>
//               <th className="px-4 py-3">Clicks</th>
//               <th className="px-4 py-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginated.map((c) => (
//               <tr key={c.id} className="border-b hover:bg-gray-50 relative">
//                 <td className="px-4 py-3">
//                   <input type="checkbox" />
//                 </td>
//                 <td className="px-4 py-3 flex items-center gap-2">
//                   <span className="flex items-center justify-center w-8 h-8 bg-indigo-100 text-indigo-700 rounded-md uppercase font-bold">
//                     {c.name.charAt(0)}
//                   </span>
//                   <div>
//                     <p className="font-medium text-gray-800">{c.name}</p>
//                     <p className="text-xs text-gray-500">ID: {c.id}</p>
//                   </div>
//                 </td>
//                 <td className="px-4 py-3">{c.user}</td>
//                 <td className="px-4 py-3">
//                   {/* Switch */}
//                   <label className="relative inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="sr-only peer"
//                       checked={c.status}
//                       onChange={() => toggleStatus(c.id)}
//                     />
//                     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-indigo-600 transition"></div>
//                     <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
//                   </label>
//                 </td>
//                 <td className="px-4 py-3">${c.budget}.00</td>
//                 <td className="px-4 py-3">0</td>
//                 <td className="px-4 py-3 text-gray-500 relative">
//                   <button onClick={() => handleMenuToggle(c.id)}>
//                     <MdArrowDropDown size={22} />
//                   </button>

//                   {openMenu === c.id && (
//                     <div className="absolute right-4 mt-2 w-32 bg-white border rounded-lg shadow-lg z-10">
//                       <button
//                         onClick={() => handleEdit(c.id)}
//                         className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDuplicate(c.id)}
//                         className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                       >
//                         Duplicate
//                       </button>
//                       <button
//                         onClick={() => handleDelete(c.id)}
//                         className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
//         <p>
//           Showing {(page - 1) * pageSize + 1} to{" "}
//           {Math.min(page * pageSize, filtered.length)} of {filtered.length} results
//         </p>
//         <div className="flex items-center gap-2">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage(page - 1)}
//             className="px-3 py-1 border rounded-md disabled:opacity-50"
//           >
//             Prev
//           </button>
//           <button className="px-3 py-1 border rounded-md bg-indigo-600 text-white">
//             {page}
//           </button>
//           <button
//             disabled={page * pageSize >= filtered.length}
//             onClick={() => setPage(page + 1)}
//             className="px-3 py-1 border rounded-md disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { MdMoreVert } from "react-icons/md";
// import { Link, useNavigate } from "react-router-dom";

// export default function AdCampaigns() {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

//   // Load campaigns from localStorage or use default if none exist
//   const [campaigns, setCampaigns] = useState(() => {
//     const savedCampaigns = localStorage.getItem("campaigns");
//     return savedCampaigns
//       ? JSON.parse(savedCampaigns)
//       : [];
//   });

//   // Save campaigns to localStorage whenever they change
//   useEffect(() => {
//     localStorage.setItem("campaigns", JSON.stringify(campaigns));
//   }, [campaigns]);

//   const filteredCampaigns = campaigns.filter((c) =>
//     c.name.toLowerCase().includes(search.toLowerCase())
//   );

//   // Toggle Status
//   const toggleStatus = (id) => {
//     setCampaigns((prev) =>
//       prev.map((c) =>
//         c.id === id ? { ...c, status: !c.status } : c
//       )
//     );
//   };

//   // const handleViewKeywords = (campaignId) => {
//   //   navigate(`/affiliate/keywords?campaign=${campaignId}`);
//   // };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen ml-55">
//       {/* Header */}
//       <h1 className="text-2xl font-bold mb-1">Ad Campaigns</h1>
//       <p className="text-gray-500 mb-4">
//         Create and manage your advertising campaigns
//       </p>

//       {/* Search & Create */}
//       <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg shadow">
//         <div className="flex space-x-2">
//           <input
//             type="text"
//             placeholder="Search campaigns..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="border rounded-lg px-3 py-1 w-64"
//           />
//           <Link to="/affiliate/createcampaign">
//             <button className="bg-purple-600 text-white px-4 py-1 rounded-lg">
//               + Create
//             </button>
//           </Link>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-lg shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100 text-gray-600 text-left">
//             <tr>
//               <th className="p-3">Campaign Name</th>
//               <th className="p-3">User Name</th>
//               <th className="p-3">Country</th>
//               <th className="p-3">Status</th>
//               <th className="p-3">Daily Budget</th>
//               <th className="p-3">Bid Price</th>
//               <th className="p-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredCampaigns.map((c) => (
//               <tr
//                 key={c.id}
//                 className="border-t hover:bg-gray-50 text-gray-700"
//               >
//                 <td className="p-3 font-medium">{c.name}</td>
//                 <td className="p-3">{c.username}</td>
//                 <td className="p-3">{c.country}</td>
//                 <td className="p-3">
//                   <label className="inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={c.status}
//                       onChange={() => toggleStatus(c.id)}
//                       className="sr-only"
//                     />
//                     <div
//                       className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${
//                         c.status ? "bg-green-500" : "bg-gray-300"
//                       }`}
//                     >
//                       <div
//                         className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
//                           c.status ? "translate-x-5" : ""
//                         }`}
//                       ></div>
//                     </div>
//                   </label>
//                 </td>

//                 {/* Safe number rendering */}
//                 <td className="p-3">
//                   ${c.budget !== undefined && c.budget !== null
//                     ? Number(c.budget).toFixed(2)
//                     : "0.00"}
//                 </td>
//                 <td className="p-3">
//                   ${c.bidPrice !== undefined && c.bidPrice !== null
//                     ? Number(c.bidPrice).toFixed(2)
//                     : "0.00"}
//                 </td>

//                 {/* <td className="p-3 flex items-center">
//                   <button
//                     onClick={() => handleViewKeywords(c.id)}
//                     className="text-purple-600 text-sm mr-3"
//                   >
//                     Keywords
//                   </button>
//                   <MdMoreVert className="text-gray-500 cursor-pointer" />
//                 </td> */}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { MdMoreVert } from "react-icons/md";
import { Link } from "react-router-dom";

export default function AdCampaigns() {
  const [search, setSearch] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token"); // JWT token

  // Fetch campaigns from backend
  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/api/affiliate/campaign", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch campaigns");
      setCampaigns(data.campaigns || []);
    } catch (err) {
      console.error(err);
      alert(`Error fetching campaigns: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // Toggle Status (update backend)
  const toggleStatus = async (id, currentStatus) => {
    try {
      const res = await fetch(`http://localhost:3000/api/affiliate/campaign/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: !currentStatus }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update status");
      }

      setCampaigns((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: !currentStatus } : c))
      );
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Delete campaign
  const deleteCampaign = async (id) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;

    try {
      const res = await fetch(`http://localhost:3000/api/affiliate/campaign/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete campaign");
      }
      setCampaigns((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Filter campaigns based on search
  const filteredCampaigns = campaigns.filter(
    (c) =>
      c.campaignName.toLowerCase().includes(search.toLowerCase()) ||
      c.userName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen ml-55">
      <h1 className="text-2xl font-bold mb-1">Ad Campaigns</h1>
      <p className="text-gray-500 mb-4">
        Create and manage your advertising campaigns
      </p>

      {/* Search & Create */}
      <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg shadow">
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-1 w-64"
          />
          <Link to="/affiliate/createcampaign">
            <button className="bg-purple-600 text-white px-4 py-1 rounded-lg">
              + Create
            </button>
          </Link>
        </div>
      </div>

      {/* Loading */}
      {loading && <p className="text-gray-500">Loading campaigns...</p>}

      {/* Table */}
      {!loading && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-600 text-left">
              <tr>
                <th className="p-3">Campaign Name</th>
                <th className="p-3">User Name</th>
                <th className="p-3">Country</th>
                <th className="p-3">Daily Budget</th>
                <th className="p-3">Bid Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCampaigns.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center p-4 text-gray-500">
                    No campaigns found
                  </td>
                </tr>
              )}
              {filteredCampaigns.map((c) => (
                <tr
                  key={c.id}
                  className="border-t hover:bg-gray-50 text-gray-700"
                >
                  <td className="p-3 font-medium">{c.campaignName}</td>
                  <td className="p-3">{c.userName}</td>
                  <td className="p-3">{c.country || "Worldwide"}</td>
                  <td className="p-3">${Number(c.budget).toFixed(2)}</td>
                  <td className="p-3">${Number(c.bidPrice).toFixed(2)}</td>
                  <td className="p-3">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={c.status}
                        onChange={() => toggleStatus(c.id, c.status)}
                        className="sr-only"
                      />
                      <div
                        className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${c.status ? "bg-green-500" : "bg-gray-300"
                          }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${c.status ? "translate-x-5" : ""
                            }`}
                        ></div>
                      </div>
                    </label>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => deleteCampaign(c.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded-md"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}








