import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Star,
  Zap,
  Box,
  Code,
  Palette,
  ArrowRight,
  Layers,
  CheckCircle,
  Type,
  Component,
  LayoutGrid,
  Cpu,
  Gauge,
  Rocket,
  Moon,
  Sun,
  Feather,
  Mail,
  Bell,
  Settings,
  User
} from "lucide-react";
import { motion } from "framer-motion";

const IconsInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Zap className="w-5 h-5 text-blue-500" />,
      title: "Pixel-Perfect Icons",
      description: "Crisp, clean vector icons at any resolution"
    },
    {
      icon: <Gauge className="w-5 h-5 text-blue-500" />,
      title: "Lightweight",
      description: "Optimized SVG and font implementations"
    },
    {
      icon: <Palette className="w-5 h-5 text-blue-500" />,
      title: "Customizable",
      description: "Change colors, sizes, and strokes easily"
    },
    {
      icon: <Moon className="w-5 h-5 text-blue-500" />,
      title: "Multiple Styles",
      description: "Filled, outline, duotone and more"
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-blue-500" />,
      title: "Accessibility",
      description: "Built with ARIA attributes"
    },
    {
      icon: <Code className="w-5 h-5 text-blue-500" />,
      title: "Easy Implementation",
      description: "Multiple integration methods"
    }
  ];

  const libraries = [
    { name: "Lucide Icons", count: 1000, icon: <Feather className="w-5 h-5" /> },
    { name: "Bootstrap Icons", count: 1500, icon: <Box className="w-5 h-5" /> },
    { name: "Font Awesome", count: 7000, icon: <Star className="w-5 h-5" /> },
    { name: "Material Icons", count: 5000, icon: <Palette className="w-5 h-5" /> },
  ];

  const steps = [
    {
      icon: <Box className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Choose Library",
      description: "Select from popular icon sets"
    },
    {
      icon: <Code className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Implement",
      description: "Add to your project"
    },
    {
      icon: <Palette className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Customize",
      description: "Adjust to match your design"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16">
        {/* Compact Hero Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
                  <Star className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium">Icon Libraries</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                  Beautiful, Consistent <span className="text-blue-600">Icons</span>
                </h1>
                <p className="text-gray-600 mb-6 max-w-2xl">
                  Thousands of carefully crafted icons to enhance your UI and improve user experience.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 shadow-sm"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1 mt-6 md:mt-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
                >
                  <div className="bg-gray-800 p-2 flex items-center">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-gray-400 text-xs ml-3">icon-preview.jsx</span>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-4 gap-3">
                      {[Mail, Bell, Settings, User, Star, Box, Code, Palette].map((Icon, i) => (
                        <div key={i} className="bg-gray-50 p-2 rounded-md flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-12 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
              >
                Icon <span className="text-blue-600">Features</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Everything you need to implement beautiful, functional icons
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-5 rounded-lg border border-gray-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-50 p-2 rounded-md">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Libraries Section */}
        <div className="py-12 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
              >
                Popular <span className="text-blue-600">Icon Libraries</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Choose from these professionally designed icon sets
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {libraries.map((library, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-sm transition-all"
                >
                  <div className="bg-blue-50 w-10 h-10 rounded-md flex items-center justify-center mb-3">
                    {library.icon}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1">{library.name}</h3>
                  <p className="text-gray-600 text-sm">{library.count.toLocaleString()}+ icons</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Implementation Section */}
        <div className="py-12 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-blue-600">3-Step</span> Process
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Get started with icons in your project
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-white rounded-full shadow-sm">
                    {step.icon}
                  </div>
                  <div className="bg-white p-5 rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                    <div className="mt-3 text-blue-600 text-sm font-medium flex items-center justify-center gap-1">
                      Step {index + 1} <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Example Section */}
        <div className="py-12 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full mb-4">
                    <Code className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium">For Developers</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Easy <span className="text-blue-600">Integration</span>
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    Multiple ways to implement icons in your projects
                  </p>
                </motion.div>
              </div>
              <div className="flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gray-900 rounded-lg overflow-hidden shadow-md"
                >
                  <div className="bg-gray-800 px-3 py-2 flex items-center">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-gray-400 text-xs ml-2">icon-usage.jsx</span>
                  </div>
                  <pre className="p-4 text-gray-100 overflow-x-auto text-xs sm:text-sm">
                    {`// Using Lucide icons in React
import { Mail, Bell } from 'lucide-react';

function NavBar() {
  return (
    <nav className="flex gap-4 p-4">
      <button className="p-2 hover:bg-gray-100 rounded-full">
        <Mail className="w-5 h-5 text-blue-600" />
      </button>
      <button className="p-2 hover:bg-gray-100 rounded-full">
        <Bell className="w-5 h-5 text-blue-600" />
      </button>
    </nav>
  );
}

// Font Awesome example
<i className="fa-solid fa-envelope text-blue-500"></i>`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="py-12 px-6 sm:px-12 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xl sm:text-2xl font-bold text-white mb-4"
            >
              Ready to Enhance Your UI?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-2 text-sm font-medium"
              >
                Back to Features
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default IconsInfo;