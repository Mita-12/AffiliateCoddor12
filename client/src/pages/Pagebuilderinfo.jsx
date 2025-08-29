import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  LayoutGrid, 
  Code, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Settings, 
  Zap,
  Move,
  Box,
  Type,
  Palette,
  Clock,
  GitBranch
} from "lucide-react";
import { motion } from "framer-motion";

const featureItems = [
  {
    icon: <Move className="w-5 h-5 text-purple-500" />,
    title: "Visual Drag & Drop",
    description: "Build pages by dragging elements onto the canvas"
  },
  {
    icon: <Box className="w-5 h-5 text-purple-500" />,
    title: "100+ Pre-designed Blocks",
    description: "Ready-to-use sections for all your needs"
  },
  {
    icon: <Monitor className="w-5 h-5 text-purple-500" />,
    title: "Responsive Controls",
    description: "Adjust layouts for all device sizes"
  },
  {
    icon: <Type className="w-5 h-5 text-purple-500" />,
    title: "Typography System",
    description: "Beautiful fonts with perfect hierarchy"
  },
  {
    icon: <Palette className="w-5 h-5 text-purple-500" />,
    title: "Global Styles",
    description: "Consistent colors across your site"
  },
  {
    icon: <Clock className="w-5 h-5 text-purple-500" />,
    title: "Revision History",
    description: "Roll back to previous versions"
  }
];

const workflowSteps = [
  {
    icon: <Monitor className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
    title: "Start Building",
    description: "Choose a template or start from scratch"
  },
  {
    icon: <Tablet className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
    title: "Customize Layout",
    description: "Drag elements and arrange your page"
  },
  {
    icon: <Smartphone className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
    title: "Preview & Publish",
    description: "Check all devices and go live"
  }
];

const PageBuilderInfo = () => {
  const navigate = useNavigate();

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16"> {/* Added mt-16 for margin top */}
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <LayoutGrid className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium">Page Builder</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Design Beautiful Websites <span className="text-purple-600">Without Code</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Our intuitive drag-and-drop builder empowers you to create professional, responsive websites with real-time previews and pixel-perfect control.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 shadow-lg"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-purple-100 rounded-2xl opacity-50 blur-lg"></div>
                  <div className="relative bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gray-800 p-3 flex items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-3 bg-gray-100 rounded-lg p-3">
                          <div className="space-y-3">
                            <div className="bg-gray-200 h-4 rounded"></div>
                            <div className="bg-gray-200 h-4 rounded"></div>
                            <div className="bg-purple-200 h-8 rounded-lg"></div>
                            <div className="bg-gray-200 h-4 rounded"></div>
                            <div className="bg-gray-200 h-4 rounded"></div>
                          </div>
                        </div>
                        <div className="col-span-9 bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="grid grid-cols-6 gap-3">
                            {[1, 2, 3, 4].map((i) => (
                              <div key={i} className="col-span-3 bg-white rounded-lg p-3 h-24 border border-gray-200"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Powerful Features for <span className="text-purple-600">Every Need</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to build stunning websites without touching a line of code.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featureItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-50 p-2 rounded-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Workflow Section */}
        <div className="py-16 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-purple-600">3-Step</span> Workflow
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get your website up and running in minutes with our intuitive process.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 mx-auto mb-6 bg-white rounded-full shadow-md">
                    {step.icon}
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                    <div className="mt-4 text-purple-600 font-medium">
                      Step {index + 1}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Developer Section */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
                    <GitBranch className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-purple-600">Customization</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Our Page Builder supports custom HTML/CSS/JS for developers who need more control. Extend functionality with your own code while still leveraging the visual editor.
                  </p>
                </motion.div>
              </div>
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gray-900 rounded-xl overflow-hidden shadow-xl"
                >
                  <div className="bg-gray-800 px-4 py-3 flex items-center">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-gray-400 text-sm ml-4">custom-element.html</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`<!-- Add custom code to any page builder element -->
<div class="custom-element" data-pb-custom>
  <style>
    .custom-element { 
      background: linear-gradient(135deg, #6e8efb, #a777e3);
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    .custom-element h3 {
      color: white;
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
  </style>
  <script>
    document.querySelector('.custom-element').addEventListener('click', () => {
      alert('Custom interaction triggered!');
    });
  </script>
  <h3>Your Custom Component</h3>
  <p>Fully integrated with the page builder</p>
</div>`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-purple-600 to-indigo-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-6"
            >
              Ready to Build Your Dream Website?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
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

export default PageBuilderInfo;