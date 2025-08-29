


// import React, { useState } from 'react';
// import { useNavigate, useParams, Outlet } from 'react-router-dom';
// import {
//   Gavel,
//   Download as DownloadIcon,
//   ShoppingCart,
//   Heart,
//   User,
//   MessageCircle,
//   PackageSearch,
//   Pencil,
// } from 'lucide-react';

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const { id: userId } = useParams();
//   const [isProfileOpen, setIsProfileOpen] = useState(false);

//   return (
//     <div className="flex min-h-screen w-full font-sans">
//       {/* Sidebar */}
//       <div className="w-1/5 bg-white p-5 shadow-md flex flex-col">
//         <h2
//           className="mb-4 border-b pb-4 text-2xl font-bold text-blue-600 cursor-pointer"
//           onClick={() => navigate('/')}
//         >
//           Codder
//         </h2>

//         {/* Profile Dropdown */}
//         <div className="mb-2.5">
//           <button
//             className="w-full flex items-center justify-between px-4 py-3 text-black rounded text-left hover:translate-x-1 hover:text-blue-400 transition-all"
//             onClick={() => setIsProfileOpen(!isProfileOpen)}
//           >
//             <span className="flex items-center gap-2.5">
//               <User className="w-5 h-5" />
//               Profile
//             </span>
//             <span className={`transition-transform duration-200 ${isProfileOpen ? 'rotate-90' : ''}`}>
//               ›
//             </span>
//           </button>

//           {isProfileOpen && (
//             <div className="ml-4 mt-1 space-y-1">
//               <button
//                 className="w-full flex items-center gap-2.5 px-4 py-2 text-black rounded text-left hover:translate-x-1 hover:text-blue-400 transition-all"
//                 onClick={() => {
//                   navigate(`/buyerprofile/${userId}/profile`);
//                   setIsProfileOpen(false);
//                 }}
//               >
//                 <PackageSearch className="w-4 h-4" />
//                 View Profile
//               </button>
//               <button
//                 className="w-full flex items-center gap-2.5 px-4 py-2 text-black rounded text-left hover:translate-x-1 hover:text-blue-400 transition-all"
//                 onClick={() => {
//                   navigate(`/buyerprofile/${userId}/update-profile`);
//                   setIsProfileOpen(false);
//                 }}
//               >
//                 <Pencil className="w-4 h-4" />
//                 Update Profile
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Other Buttons */}
//         <button onClick={() => navigate(`/buyerprofile/${userId}/products`)} className="sidebar-btn">Product</button>
//         <button onClick={() => navigate(`/buyerprofile/${userId}/wishlist`)} className="sidebar-btn">Wishlist</button>
//         <button onClick={() => navigate(`/buyerprofile/${userId}/order-history`)} className="sidebar-btn">Order History</button>
//         <button onClick={() => navigate(`/buyerprofile/${userId}/cart`)} className="sidebar-btn">Cart</button>
//         <button onClick={() => navigate(`/buyerprofile/${userId}/download`)} className="sidebar-btn">Downloads</button>
//         <button onClick={() => navigate('/chat')} className="sidebar-btn">Messages</button>
//         <button onClick={() => navigate(`/buyerprofile/${userId}/biddingauction`)} className="sidebar-btn">Bidding Auction</button>
//       </div>

//       {/* Content Area */}
//       <div className="w-4/5 p-5 bg-gray-100 overflow-y-auto">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Outlet, useLocation } from 'react-router-dom';
import {
  Gavel,
  Download as DownloadIcon,
  ShoppingCart,
  Heart,
  User,
  MessageCircle,
  PackageSearch,
  Pencil,
  ChevronRight,
  Box,
  List,
  ShoppingBag,
  FileText,
  Home
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: userId ,chatId} = useParams();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Set profile open by default if we're on a profile-related route
  useEffect(() => {
    const profileRoutes = [
      `/buyerprofile/${userId}/profile`,
      `/buyerprofile/${userId}/update-profile`
    ];
    setIsProfileOpen(profileRoutes.includes(location.pathname));
  }, [location.pathname, userId]);

  // Sidebar button component for consistency
  const SidebarButton = ({ icon: Icon, label, onClick, isActive = false }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
        isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
      } hover:translate-x-1 hover:shadow-sm`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen w-full font-sans bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white p-4 shadow-lg flex flex-col border-r border-gray-200">
        {/* Logo */}
        <div
          className="mb-6 pb-4 border-b border-gray-200 flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-blue-600">Codder</h2>
        </div>

        {/* Profile Dropdown */}
        <div className="mb-2">
          <button
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all duration-200 hover:bg-blue-50 hover:text-blue-600"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <span className="flex items-center gap-3">
              <User className="w-5 h-5" />
              <span>Profile</span>
            </span>
            <ChevronRight
              className={`w-4 h-4 transition-transform duration-200 ${isProfileOpen ? 'rotate-90' : ''}`}
            />
          </button>

          {isProfileOpen && (
            <div className="ml-8 mt-1 space-y-1">
              <SidebarButton
                icon={PackageSearch}
                label="View Profile"
                onClick={() => {
                  navigate(`/buyerprofile/${userId}/profile`);
                  setIsProfileOpen(true);
                }}
                isActive={location.pathname === `/buyerprofile/${userId}/profile`}
              />
              <SidebarButton
                icon={Pencil}
                label="Update Profile"
                onClick={() => {
                  navigate(`/buyerprofile/${userId}/update-profile`);
                  setIsProfileOpen(true);
                }}
                isActive={location.pathname === `/buyerprofile/${userId}/update-profile`}
              />
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <div className="space-y-1 mt-2">
          <SidebarButton
            icon={ShoppingBag}
            label="Products"
            onClick={() => navigate(`/buyerprofile/${userId}/products`)}
            isActive={location.pathname === `/buyerprofile/${userId}/products`}
          />
          <SidebarButton
            icon={Heart}
            label="Wishlist"
            onClick={() => navigate(`/buyerprofile/${userId}/wishlist`)}
            isActive={location.pathname === `/buyerprofile/${userId}/wishlist`}
          />
          <SidebarButton
            icon={List}
            label="Order History"
            onClick={() => navigate(`/buyerprofile/${userId}/order-history`)}
            isActive={location.pathname === `/buyerprofile/${userId}/order-history`}
          />
          <SidebarButton
            icon={ShoppingCart}
            label="Cart"
            onClick={() => navigate(`/buyerprofile/${userId}/cart`)}
            isActive={location.pathname === `/buyerprofile/${userId}/cart`}
          />
          <SidebarButton
            icon={DownloadIcon}
            label="Downloads"
            onClick={() => navigate(`/buyerprofile/${userId}/download`)}
            isActive={location.pathname === `/buyerprofile/${userId}/download`}
          />
          <SidebarButton
            icon={MessageCircle}
            label="Messages"
            onClick={() => navigate(`/messages/${userId}`)}
            isActive={location.pathname === '/chat'}
          />
          <SidebarButton
            icon={Gavel}
            label="Bidding Auction"
            onClick={() => navigate(`/buyerprofile/${userId}/biddingauction`)}
            isActive={location.pathname === `/buyerprofile/${userId}/biddingauction`}
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar