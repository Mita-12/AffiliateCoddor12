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

      console.log(userDetails.name);

      const response = await axios.get(
        `http://localhost:3000/api/seller/profile/${userDetails.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // setUser(response.data?.user || null);
      setUser(userDetails)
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
       
 <img src="codor4.png" alt="Codder" onClick={()=> navigate('/')} className="cursor-pointer h-12 w-40 ml-10"/>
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

          {user ? (
            <Avatar
              className="cursor-pointer"
              onClick={() => navigate(`/sellerProfile/${user.id}`)}
            >
              <AvatarImage 
               src={user.profilePhoto || "https://github.com/shadcn.png"}

                alt="User profile"
              />
              <AvatarFallback>
                {user.name?.slice(0, 2).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 rounded-full bg-emerald-400 text-sm font-semibold flex items-center gap-1 transition-all"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          )
          }
        </div>
      </div>
      <NavProducts />
    </nav>
  );
};

export default Navbar;