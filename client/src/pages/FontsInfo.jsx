import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Type,
  Bold,
  Italic,
  Underline,
  Heading,
  List,
  AlignLeft,
  Code,
  ArrowRight,
  Circle,
  Smartphone,
  Clock,
  Palette,
  ArrowDownToLine
} from "lucide-react";
import { motion } from "framer-motion";

const FontsInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Type className="w-5 h-5 text-blue-600" />,
      title: "Google Fonts",
      description: "600+ font families available"
    },
    {
      icon: <Bold className="w-5 h-5 text-blue-600" />,
      title: "Font Weights",
      description: "Light to Black weight options"
    },
    {
      icon: <AlignLeft className="w-5 h-5 text-blue-600" />,
      title: "Text Alignment",
      description: "Left, center, right & justify"
    },
    {
      icon: <Heading className="w-5 h-5 text-blue-600" />,
      title: "Heading Styles",
      description: "H1-H6 with consistent sizing"
    },
    {
      icon: <List className="w-5 h-5 text-blue-600" />,
      title: "List Styles",
      description: "Bulleted, numbered & custom"
    },
    {
      icon: <Palette className="w-5 h-5 text-blue-600" />,
      title: "Color Options",
      description: "Full color control for text"
    }
  ];

  const steps = [
    {
      icon: <Type className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Choose Fonts",
      description: "Select from our font library"
    },
    {
      icon: <Code className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Implement",
      description: "Add classes to your elements"
    },
    {
      icon: <ArrowDownToLine className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Customize",
      description: "Adjust size, weight and spacing"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <Type className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium">Typography System</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Beautiful <span className="text-blue-600">Typography</span> Made Simple
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Access hundreds of fonts with perfect sizing, spacing and responsive controls to create stunning typography.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 shadow-lg"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-blue-100 rounded-2xl opacity-50 blur-lg"></div>
                  <div className="relative bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gray-800 p-3 flex items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        <h1 className="text-3xl font-bold text-gray-900">Heading 1</h1>
                        <h2 className="text-2xl font-semibold text-gray-800">Heading 2</h2>
                        <h3 className="text-xl font-medium text-gray-700">Heading 3</h3>
                        <p className="text-base text-gray-600">
                          This is a paragraph with normal text. The quick brown fox jumps over the lazy dog.
                        </p>
                        <p className="text-sm text-gray-500">
                          Small text for captions and secondary information.
                        </p>
                        <div className="flex gap-4 pt-2">
                          <span className="font-bold">Bold</span>
                          <span className="italic">Italic</span>
                          <span className="underline">Underline</span>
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
                Powerful <span className="text-blue-600">Typography</span> Features
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to create beautiful, readable text across all devices.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-50 p-2 rounded-lg">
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

        {/* Implementation Section */}
        <div className="py-16 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-blue-600">3-Step</span> Setup
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get beautiful typography in minutes.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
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
                    <div className="mt-4 text-blue-600 font-medium flex items-center justify-center gap-1">
                      Step {index + 1} <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Example Section */}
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
                    <Code className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-blue-600">Font Controls</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Full control over typography with our comprehensive font system and utility classes.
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
                    <span className="text-gray-400 text-sm ml-4">typography.css</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`/* Font families */
.font-sans {
  font-family: 'Inter', system-ui, sans-serif;
}
.font-serif {
  font-family: 'Lora', Georgia, serif;
}
.font-mono {
  font-family: 'Fira Code', monospace;
}

/* Font sizes */
.text-xs { font-size: 0.75rem; }
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
/* ... up to text-6xl */

/* Font weights */
.font-thin { font-weight: 100; }
.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }

/* Letter spacing */
.tracking-tight { letter-spacing: -0.05em; }
.tracking-normal { letter-spacing: 0; }
.tracking-wide { letter-spacing: 0.05em; }

/* Line height */
.leading-none { line-height: 1; }
.leading-tight { line-height: 1.25; }
.leading-normal { line-height: 1.5; }

/* Responsive typography */
@media (min-width: 768px) {
  .md\\:text-lg { font-size: 1.125rem; }
  .md\\:leading-relaxed { line-height: 1.625; }
}

/* Custom font face */
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom-font.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-6"
            >
              Ready to Elevate Your Typography?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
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

export default FontsInfo;