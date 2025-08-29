import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Code,
  LayoutTemplate,
  Smartphone,
  Globe,
  Zap,
  CheckCircle,
  ArrowRight,
  Cpu,
  Box,
  Type
} from "lucide-react";
import { motion } from "framer-motion";

const HTML5Info = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <LayoutTemplate className="w-5 h-5 text-orange-500" />,
      title: "Semantic Elements",
      description: "Better structure with tags like <header>, <footer>, <article>"
    },
    {
      icon: <Globe className="w-5 h-5 text-orange-500" />,
      title: "Offline Support",
      description: "Application cache and service workers"
    },
    {
      icon: <Smartphone className="w-5 h-5 text-orange-500" />,
      title: "Mobile Ready",
      description: "Built with responsive design in mind"
    },
    {
      icon: <Box className="w-5 h-5 text-orange-500" />,
      title: "Multimedia",
      description: "Native audio and video support"
    },
    {
      icon: <Cpu className="w-5 h-5 text-orange-500" />,
      title: "Canvas & SVG",
      description: "Rich graphics capabilities"
    },
    {
      icon: <Type className="w-5 h-5 text-orange-500" />,
      title: "Web Storage",
      description: "Client-side data storage"
    }
  ];

  const steps = [
    {
      icon: <Code className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Modern Markup",
      description: "Use semantic HTML5 elements"
    },
    {
      icon: <LayoutTemplate className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Responsive Design",
      description: "Add viewport meta tag"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Validate",
      description: "Check W3C compliance"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16">
        {/* Compact Hero Section */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 py-12 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
                  <Code className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium">HTML5 Standard</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                  Modern Web <span className="text-orange-600">Foundation</span>
                </h1>
                <p className="text-gray-600 mb-6 max-w-2xl">
                  The latest evolution of the standard that defines HTML, with new elements, attributes, and behaviors.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 shadow-sm"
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
                    <span className="text-gray-400 text-xs ml-3">index.html</span>
                  </div>
                  <div className="p-4">
                    <pre className="text-xs sm:text-sm text-orange-800 overflow-x-auto">
                      {`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width">
  <title>HTML5 Page</title>
</head>
<body>
  <header>...</header>
  <main>...</main>
</body>
</html>`}
                    </pre>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Rest of the content remains the same */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Features section */}
            <div className="text-center mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
              >
                Powerful HTML5 <span className="text-orange-600">Features</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Everything you need to build modern, semantic web applications.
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
                    <div className="bg-orange-50 p-2 rounded-md">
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

        {/* Workflow Section */}
        <div className="py-12 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-orange-600">3-Step</span> Setup
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Get started with modern HTML5 in minutes.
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
                    <div className="mt-3 text-orange-600 text-sm font-medium flex items-center justify-center gap-1">
                      Step {index + 1} <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Example Section */}
        <div className="py-12 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full mb-4">
                    <Code className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-medium">For Developers</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Advanced <span className="text-orange-600">Features</span>
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    Leverage HTML5's powerful APIs for modern web applications.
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
                    <span className="text-gray-400 text-xs ml-2">html5-features.html</span>
                  </div>
                  <pre className="p-4 text-gray-100 overflow-x-auto text-xs sm:text-sm">
                    {`<!-- Geolocation API -->
<button onclick="getLocation()">Get Location</button>

<!-- Canvas Element -->
<canvas id="myCanvas"></canvas>

<!-- Web Storage -->
<script>
  localStorage.setItem('key', 'value');
</script>`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-12 px-6 sm:px-12 bg-gradient-to-r from-orange-600 to-amber-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xl sm:text-2xl font-bold text-white mb-4"
            >
              Ready to Build Modern Websites?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-2 text-sm font-medium"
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

export default HTML5Info;