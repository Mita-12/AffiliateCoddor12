// import React, { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import { Button } from '../components/ui/button'
// import { BadgeDollarSign } from 'lucide-react';

// const SharedNavbar = () => {
//   const navigate = useNavigate();
//   const [openMenu, setOpenMenu] = useState(false);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const query = e.target.search.value.trim();
//     if (query) {
//       alert(`Search for: ${query}`);
//     }
//   };

//   return (
//     <nav className="bg-[#312e2e] shadow-lg font-sans">
//       <div className="max-w-7xl mx-auto flex items-center px-4 py-2">
//         {/* Logo */}
//         <Link to="/" className="flex items-center">
//           <img
//             src="https://dynamic.brandcrowd.com/asset/logo/f2efb19e-2965-42ce-ad7d-8b10eccb1c7a/logo-search-grid-1x?logoTemplateVersion=4&v=638791078862700000&text=coddor&colorpalette=grayscale"
//             alt="logo"
//             className="h-12 w-32 rounded-2xl mr-2 shadow-md bg-white"
//           />
//         </Link>

//         {/* Desktop Buttons */}
//         <div className="hidden md:flex items-center gap-4 ml-auto">
//           <Button
//             onClick={() => navigate('/domain')}
//             className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-violet-500 text-white font-bold px-5 py-2 rounded-xl shadow hover:from-violet-600 hover:to-green-500 hover:scale-105 active:scale-95 transition-all duration-200"
//           >
//             Domain Auction <BadgeDollarSign className="w-5 h-5" />
//           </Button>
//           <Button
//             onClick={() => navigate("/login")}
//             className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-2 font-bold text-lg rounded-xl shadow hover:from-cyan-500 hover:to-blue-700 hover:scale-105 active:scale-95 transition-all duration-200"
//           >
//             Log in
//           </Button>
//         </div>

//         {/* Mobile Hamburger */}
//         <div className="md:hidden ml-auto">
//           <button
//             onClick={() => setOpenMenu(!openMenu)}
//             className="text-white text-3xl focus:outline-none"
//             aria-label="Open Menu"
//           >
//             ☰
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {openMenu && (
//         <div className="md:hidden px-4 py-6 space-y-4 bg-gradient-to-b from-gray-100 to-gray-200 shadow-lg rounded-b-2xl">
//           {/* Mobile Domain Auction Button */}
//           <Button
//             onClick={() => {
//               navigate('/domain');
//               setOpenMenu(false);
//             }}
//             className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-violet-500 text-white font-bold px-5 py-2 rounded-xl shadow hover:from-violet-600 hover:to-green-500 hover:scale-105 active:scale-95 transition-all duration-200"
//           >
//             Domain Auction <BadgeDollarSign className="w-5 h-5" />
//           </Button>
//           {/* Mobile Search */}
//           <form onSubmit={handleSearch} className="flex flex-col space-y-2 mt-2">
//             <input
//               name="search"
//               placeholder="Search templates..."
//               className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-300"
//             />
//             <Button
//               type="submit"
//               className="bg-gradient-to-r from-violet-500 to-cyan-400 text-white px-4 py-2 rounded-full font-bold hover:from-cyan-500 hover:to-violet-700 hover:scale-105 active:scale-95 transition-all duration-200"
//             >
//               Search
//             </Button>
//           </form>
//           {/* Mobile Login */}
//           <Button
//             onClick={() => {
//               navigate("/login");
//               setOpenMenu(false);
//             }}
//             className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-2 rounded-xl font-bold text-lg shadow hover:from-cyan-500 hover:to-blue-700 hover:scale-105 active:scale-95 transition-all duration-200"
//           >
//             Log in
//           </Button>
//         </div>
//       )}
//     </nav>
//   )
// }

// export default SharedNavbar



// SharedNavbar.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { BadgeDollarSign } from 'lucide-react';

const SharedNavbar = () => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) alert(`Search for: ${query}`);
  };

  return (
    <nav className="bg-[#312e2e] shadow-lg font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://dynamic.brandcrowd.com/asset/logo/f2efb19e-2965-42ce-ad7d-8b10eccb1c7a/logo-search-grid-1x?logoTemplateVersion=4&v=638791078862700000&text=coddor&colorpalette=grayscale"
            alt="logo"
            className="h-12 w-32 rounded-2xl shadow-md bg-white"
          />
        </Link>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            onClick={() => navigate('/domain')}
            className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-violet-500 text-white font-bold px-5 py-2 rounded-xl shadow hover:scale-105 active:scale-95 transition-all"
          >
            Domain Auction <BadgeDollarSign className="w-5 h-5" />
          </Button>
          <Button
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-2 font-bold text-lg rounded-xl shadow hover:scale-105 active:scale-95 transition-all"
          >
            Log in
          </Button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="text-white text-3xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {openMenu && (
        <div className="md:hidden px-4 py-4 space-y-4 bg-white text-black shadow-lg">
          <Button
            onClick={() => {
              navigate('/domain');
              setOpenMenu(false);
            }}
            className="w-full bg-gradient-to-r from-green-400 to-violet-500 text-white font-bold py-2 rounded-xl shadow"
          >
            Domain Auction <BadgeDollarSign className="ml-2" />
          </Button>

          <form onSubmit={handleSearch} className="flex flex-col space-y-2">
            <input
              name="search"
              placeholder="Search templates..."
              className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-violet-500 to-cyan-400 text-white py-2 rounded-full font-bold"
            >
              Search
            </Button>
          </form>

          <Button
            onClick={() => {
              navigate('/login');
              setOpenMenu(false);
            }}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-2 rounded-xl font-bold"
          >
            Log in
          </Button>
        </div>
      )}
    </nav>
  );
};

export default SharedNavbar;
