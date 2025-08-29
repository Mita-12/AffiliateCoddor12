import React, { useState } from 'react';
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from 'react-icons/md';

const ExplorePage = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isExploreOpen, setIsExploreOpen] = useState(false);

  const menuData = [
    {
      title: "Development",
      submenus: [
        {
          title: "Web Development",
          items: ["JavaScript", "React", "Angular", "CSS", "Node.js"]
        },
        {
          title: "Mobile Development",
          items: ["Android", "iOS", "Flutter", "React Native"]
        },
        {
          title: "Game Development",
          items: ["Unity", "Unreal Engine", "Game Design"]
        }
      ]
    },
    {
      title: "Business",
      submenus: [
        {
          title: "Finance",
          items: ["Accounting", "Investing", "Cryptocurrency"]
        },
        {
          title: "Entrepreneurship",
          items: ["Startups", "Freelancing", "Leadership"]
        }
      ]
    },
    {
      title: "Design",
      submenus: [
        {
          title: "Graphic Design",
          items: ["Photoshop", "Illustrator", "Logo Design", "Typography"]
        },
        {
          title: "UI/UX Design",
          items: ["Figma", "Sketch", "Wireframing", "User Research"]
        }
      ]
    },
    {
      title: "Marketing",
      submenus: [
        {
          title: "Digital Marketing",
          items: ["SEO", "Social Media", "Email Marketing", "Google Ads"]
        },
        {
          title: "Content Marketing",
          items: ["Copywriting", "Blogging", "Video Production"]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
       
        
        {/* Explore Button and Dropdown */}
        <div className="relative inline-block">
          {/* Main Explore Button */}
          <button
            className="flex items-center text-gray-800 hover:text-purple-700 px-4 py-2.5 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors duration-200 "
            onMouseEnter={() => {
              setIsExploreOpen(true);
              setActiveMenu(null);
              setActiveSubmenu(null);
            }}
            onMouseLeave={() => {
              if (!document.querySelector('.dropdown-container:hover')) {
                setIsExploreOpen(false);
              }
            }}
          >
            Explore
            <MdKeyboardArrowDown
              size={18}
              className={`ml-1 transition-transform duration-200 ${isExploreOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Main Dropdown Container */}
          {isExploreOpen && (
            <div 
              className=" absolute left-0 top-full  z-20 text-sm w-[800px] pt-1  overflow-hidden"
              onMouseEnter={() => setIsExploreOpen(true)}
              onMouseLeave={() => setIsExploreOpen(false)}
            >
              {/* Arrow at top */}
              <div className="absolute -top-2 left-6 w-4 h-4 bg-white transform rotate-45 border-t border-l border-gray-200 z-10"></div>

              <div className="flex h-[400px]">
                {/* First Level - Categories (30%) */}
                <div className="w-[30%] p-4 bg-gray-50 border-r border-gray-200 overflow-y-auto">
                  <h3 className="font-bold mb-4 text-gray-900 text-base">Categories</h3>
                  <ul className="space-y-1">
                    {menuData.map((category, index) => (
                      <li
                        key={index}
                        className={`p-2 rounded-md cursor-pointer transition-colors duration-150 ${
                          activeMenu === index 
                            ? "bg-purple-50 text-purple-700 font-medium" 
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                        onMouseEnter={() => {
                          setActiveMenu(index);
                          setActiveSubmenu(null);
                        }}
                      >
                        <div className="flex items-center">
                          <span>{category.title}</span>
                          <MdKeyboardArrowRight
                            className={`ml-auto ${activeMenu === index ? "text-purple-500" : "text-gray-400"}`}
                            size={18}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Second Level - Subcategories (30%) */}
                {activeMenu !== null && (
                  <div className="w-[30%] p-4 border-r border-gray-200 overflow-y-auto">
                    <h3 className="font-bold mb-4 text-gray-900 text-base">
                      {menuData[activeMenu].title}
                    </h3>
                    <ul className="space-y-1">
                      {menuData[activeMenu].submenus.map((submenu, subIndex) => (
                        <li 
                          key={subIndex}
                          className="relative"
                        >
                          <div
                            className={`p-2 rounded-md cursor-pointer transition-colors duration-150 ${
                              activeSubmenu === subIndex 
                                ? "bg-purple-50 text-purple-700 font-medium" 
                                : "hover:bg-gray-100 text-gray-700"
                            }`}
                            onMouseEnter={() => {
                              setActiveSubmenu(subIndex);
                            }}
                          >
                            <div className="flex items-center">
                              <span>{submenu.title}</span>
                              <MdKeyboardArrowRight
                                className={`ml-auto ${activeSubmenu === subIndex ? "text-purple-500" : "text-gray-400"}`}
                                size={18}
                              />
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Third Level - Items (40%) */}
                {activeMenu !== null && activeSubmenu !== null && (
                  <div className="w-[40%] p-4 overflow-y-auto">
                    <div>
                      <h3 className="font-bold mb-4 text-gray-900 text-base">
                        {menuData[activeMenu].submenus[activeSubmenu].title}
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {menuData[activeMenu].submenus[activeSubmenu].items.map((item, itemIndex) => (
                          <a
                            key={itemIndex}
                            href="#"
                            className="p-2 text-gray-700 hover:bg-gray-100 hover:text-purple-700 rounded-md transition-colors duration-150 block text-sm"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Page Content */}
      
      </div>
    </div>
  );
};

export default ExplorePage;