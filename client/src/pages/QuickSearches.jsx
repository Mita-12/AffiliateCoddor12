import { Button } from "@/components/ui/button";
import axios from "axios";
import {useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Sample search terms
// const quickSearches = [
//   "e-commerce",
//   "games",
//   "html",
//   "script",
//   "Wordpress",
//   "live Streaming app",
//   "lms",
//   "portfolio",
//   "booking system",
//   "admin panel",
//   "crypto tools",
//   "education",
// ];





const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

export default function QuickSearchesSection() {
  const navigate = useNavigate();
  const [themes, setThemes] = useState([]);

  useEffect(() => {
    const fetchThemes = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/product/getAll");
        if (res.data.success) {
          setThemes(res.data.products);
        }
      } catch (err) {
        console.error("Error fetching themes:", err);
      }
    };

    fetchThemes();
  }, []);

 
  const uniqueCategories = [...new Set(themes.map((item) => item.productCategory))];

  return (
    <div className="mx-auto px-4 py-10 max-w-7xl">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Quick Searches</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {uniqueCategories.map((category) => {
          const route = `/${category.toLowerCase().replace(/\s+/g, "-")}`;

          return (
            <Button
              onClick={() => navigate(route)}
              key={category}
              variant=""
              className="px-5 py-2 cursor-pointer w-full text-sm text-blue-800 hover:bg-blue-100 hover:text-blue-900 hover:shadow-md transition-transform duration-200 hover:scale-105"
            >
              {category}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

