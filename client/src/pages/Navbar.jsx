// import React, { useEffect, useState } from "react";
// import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { BadgeDollarSign, LogIn } from "lucide-react";
// import NavProducts from "./NavProducts";
// import axios from "axios";

// const Navbar = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { userId } = useParams();
//   const fetchUser = async () => {
//     const token = localStorage.getItem("token");
//     const userData = localStorage.getItem("user");
     
     
//     if (!token || !userData) {
//       setLoading(false);
//       return;
//     }

//     try {
//       const userDetails = JSON.parse(userData);

//       console.log(userDetails.name);
// console.log(userData.role);
//       const response = await axios.get(
//         `http://localhost:3000/api/seller/profile/${userDetails.id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       //  setUser(response.data?.user || null);
//       setUser(userDetails)
//     } catch (err) {
//       console.error("Failed to fetch user:", err);
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUser();

//     const handleStorageChange = () => {
//       fetchUser();
//     };

//     window.addEventListener("user-logged-in", handleStorageChange);
//     return () => {
//       window.removeEventListener("user-logged-in", handleStorageChange);
//     };
//   }, []);

//   const navLinks = [
//     { to: "/", label: "Home" },
//     { to: "/html", label: "Templates" },
//     { to: "/script", label: "Code" },
//     { to: "/mobileScript", label: "Mobile App" },
//     { to: "/uitemplate", label: "UI/UX" },
//     { to: "/tools", label: "Tools" },
//   ];

//   if (loading) {
//     return <div>Loading...</div>; 
//   }

//   return (
//     <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-2xl font-sans">
//       <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-4 py-3 flex items-center justify-between">
       
//  <img 
//           src="/coddor.png" 
//           alt="Codder" 
//           onClick={() => navigate('/')} 
//           className="cursor-pointer h-12 w-40 ml-10"
//           onError={(e) => {
//             console.error('Failed to load logo:', e.target.src);
//             e.target.src = '/fallback-logo.png'; // Add a fallback
//           }}
//         />
//                 <div className="hidden md:flex items-center gap-6 text-sm font-medium">
//           {navLinks.map(({ to, label }) => (
//             <Link
//               key={to}
//               to={to}
//               className={`text-gray-300 hover:text-emerald-400 transition-colors ${
//                 location.pathname === to ? "font-bold text-emerald-500" : ""
//               }`}
//             >
//               {label}
//             </Link>
//           ))}

//           <Link
//             to="/domain"
//             className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
//           >
//             <BadgeDollarSign className="w-4 h-4" />
//             Domain Auction
//           </Link>

//          {user ? (
//             <Avatar
//               className="cursor-pointer"
//               onClick={() => {
//                 if (user.role === "seller") {
//                   navigate(`/sellerProfile/${user.id}`);
//                 } else if (user.role === "buyer") {
//                   navigate(`/buyerProfile/${user.id}`);
//                 } else if (user.role === "admin") {
//                   navigate("/admin/dashboard");
//                 } else {
//                   console.warn("Unknown user role:", user.role);
//                 }
//               }}
//             >
//               <AvatarImage
//                 src={user.profilePhoto || "https://github.com/shadcn.png"}
//                 alt="User profile"
//               />
//               <AvatarFallback>
//                 {user.name?.slice(0, 2).toUpperCase() || "U"}
//               </AvatarFallback>
//             </Avatar>
//           ) : (
//             <Link
//               to="/login"
//               className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
//             >
//               <LogIn className="w-4 h-4" />
//               Login
//             </Link>
//           )}
//         </div>
//       </div>
//       <NavProducts />
//     </nav>
//   );
// };

// export default Navbar;


// // import React, { useEffect, useState } from "react";
// // import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
// // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // import { BadgeDollarSign, LogIn } from "lucide-react";
// // import NavProducts from "./NavProducts";
// // import axios from "axios";

// // const Navbar = () => {
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const { userId } = useParams(); 

// //   const fetchUserById = async () => {
// //     if (!userId) {
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const response = await axios.get(`http://localhost:3000/api/users/${userId}`);
// //       setUser(response.data.user); // Must include role, name, profilePhoto
// //     } catch (error) {
// //       console.error("Error fetching user by ID:", error);
// //       setUser(null);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchUserById();
// //   }, [userId]);

// //   const navLinks = [
// //     { to: "/", label: "Home" },
// //     { to: "/html", label: "Templates" },
// //     { to: "/script", label: "Code" },
// //     { to: "/mobileScript", label: "Mobile App" },
// //     { to: "/uitemplate", label: "UI/UX" },
// //     { to: "/tools", label: "Tools" },
// //   ];

// //   if (loading) {
// //     return <div>Loading...</div>;
// //   }

// //   return (
// //     <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-2xl font-sans">
// //       <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-4 py-3 flex items-center justify-between">
// //         <img
// //           src="codor4.png"
// //           alt="Codder"
// //           onClick={() => navigate("/")}
// //           className="cursor-pointer h-12 w-40 ml-10"
// //         />

// //         <div className="hidden md:flex items-center gap-6 text-sm font-medium">
// //           {navLinks.map(({ to, label }) => (
// //             <Link
// //               key={to}
// //               to={to}
// //               className={`text-gray-300 hover:text-emerald-400 transition-colors ${
// //                 location.pathname === to ? "font-bold text-emerald-500" : ""
// //               }`}
// //             >
// //               {label}
// //             </Link>
// //           ))}

// //           <Link
// //             to="/domain"
// //             className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
// //           >
// //             <BadgeDollarSign className="w-4 h-4" />
// //             Domain Auction
// //           </Link>

//           // {user ? (
//           //   <Avatar
//           //     className="cursor-pointer"
//           //     onClick={() => {
//           //       if (user.role === "seller") {
//           //         navigate(`/sellerProfile/${user.id}`);
//           //       } else if (user.role === "buyer") {
//           //         navigate(`/buyerProfile/${user.id}`);
//           //       } else if (user.role === "admin") {
//           //         navigate("/admin/dashboard");
//           //       } else {
//           //         console.warn("Unknown user role:", user.role);
//           //       }
//           //     }}
//           //   >
//           //     <AvatarImage
//           //       src={user.profilePhoto || "https://github.com/shadcn.png"}
//           //       alt="User profile"
//           //     />
//           //     <AvatarFallback>
//           //       {user.name?.slice(0, 2).toUpperCase() || "U"}
//           //     </AvatarFallback>
//           //   </Avatar>
//           // ) : (
//           //   <Link
//           //     to="/login"
//           //     className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
//           //   >
//           //     <LogIn className="w-4 h-4" />
//           //     Login
//           //   </Link>
//           // )}
// //         </div>
// //       </div>
// //       <NavProducts />
// //     </nav>
// //   );
// // };

// // export default Navbar;







import React, { useEffect, useState } from "react";
import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BadgeDollarSign, LogIn } from "lucide-react";
import NavProducts from "./NavProducts";
import axios from "axios";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = useParams();
  
  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      setLoading(false);
      return;
    }

    try {
      const userDetails = JSON.parse(userData);
      const response = await axios.get(
        `http://localhost:3000/api/seller/profile/${userDetails.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response);
      
      setUser(userDetails); // You can use response.data if needed
    } catch (err) {
      console.error("Failed to fetch user:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();

    const handleStorageChange = () => {
      fetchUser();
    };

    window.addEventListener("user-logged-in", handleStorageChange);
    return () => {
      window.removeEventListener("user-logged-in", handleStorageChange);
    };
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/html", label: "Templates" },
    { to: "/script", label: "Code" },
    { to: "/mobileScript", label: "Mobile App" },
    { to: "/uitemplate", label: "UI/UX" },
    { to: "/tools", label: "Tools" },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-2xl font-sans">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-4 py-3 flex items-center justify-between">
        <img
          src="/coddor.png"
          alt="Codder"
          onClick={() => navigate("/")}
          className="cursor-pointer h-12 w-40 ml-10"
          onError={(e) => {
            console.error("Failed to load logo:", e.target.src);
            e.target.src = "/fallback-logo.png";
          }}
        />

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-gray-300 hover:text-emerald-400 transition-colors ${
                location.pathname === to ? "font-bold text-emerald-500" : ""
              }`}
            >
              {label}
            </Link>
          ))}

          <Link
            to="/domain"
            className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
          >
            <BadgeDollarSign className="w-4 h-4" />
            Domain Auction
          </Link>

          {/* {user ? (
            <Avatar
              className="cursor-pointer w-10 h-10 ring-2 ring-emerald-400 hover:scale-105 transition"
              onClick={() => {
                if (user.role === "seller") {
                  navigate(`/sellerProfile/${user.id}`);
                } else if (user.role === "buyer") {
                  navigate(`/buyerProfile/${user.id}`);
                } else if (user.role === "admin") {
                  navigate("/admin/dashboard");
                } else {
                  console.warn("Unknown user role:", user.role);
                }
              }}
            >
              {user.profilePhoto ? (
                <AvatarImage
                  src={`http://localhost:3000/1750756936002.png`}
                  alt="User profile"
                  onError={(e) => {
                    console.error("Avatar failed to load:", e.target.src);
                    e.target.src = "https://github.com/shadcn.png";
                  }}
                />
              ) : (
                <AvatarFallback className="bg-blue-100 text-blue-600 text-sm font-semibold">
                  {user.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase() || "U"}
                </AvatarFallback>
              )}
            </Avatar>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          )} */}

          {user ? (
          <Avatar
  className="cursor-pointer w-10 h-10 ring-2 ring-emerald-400 hover:scale-105 transition"
  onClick={() => {
    if (user.role === "seller") {
      navigate(`/sellerProfile/${user.id}`);
    } else if (user.role === "buyer") {
      navigate(`/buyerProfile/${user.id}`);
    } else if (user.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      console.warn("Unknown user role:", user.role);
    }
  }}
>
  {user.profilePhoto ? (
    <AvatarImage
      src={`http://localhost:3000/${user.profilePhoto}`}
      alt="U"
      onError={(e) => {
        console.error("Avatar failed to load:", e.target.src);
        e.target.src = "https://github.com/shadcn.png";
      }}
    />
  ) : (
    <AvatarFallback className="bg-blue-100 text-blue-600 text-sm font-semibold">
      {user.name?.split(" ").map((n) => n[0]).join("").toUpperCase() || "U"}
    </AvatarFallback>
  )}
</Avatar>):
 <Link
              to="/login"
              className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
}

        </div>
      </div>
      <NavProducts />
    </nav>
  );
};

export default Navbar;