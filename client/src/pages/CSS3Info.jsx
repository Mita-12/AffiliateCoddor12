import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Code2,
  LayoutTemplate,
  Palette,
  Move,
  Grid3x3,
  Smartphone,
  CheckCircle,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

const CSS3Info = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: LayoutTemplate,
      title: "Flexbox & Grid",
      description: "Modern layout systems for perfect alignment"
    },
    {
      icon: Palette,
      title: "Variables",
      description: "Reusable values for consistent styling"
    },
    {
      icon: Move,
      title: "Animations",
      description: "Smooth transitions and keyframe animations"
    },
    {
      icon: Smartphone,
      title: "Responsive",
      description: "Media queries for all device sizes"
    }
  ];

  const examples = [
    {
      title: "Flexbox Layout",
      code: `.container {
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
}`
    },
    {
      title: "CSS Grid",
      code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}`
    },
    {
      title: "Animations",
      code: `@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fadeIn 0.5s ease-in;
}`
    }
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800 pt-20">
        {/* Hero Section with Gradient Background */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full mb-4 backdrop-blur-sm">
                  <Code2 className="w-4 h-4" />
                  <span className="text-sm font-medium">CSS3</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold mb-3 leading-tight">
                  Style with <span className="text-yellow-300">Modern CSS</span>
                </h1>
                <p className="text-blue-100 mb-6 max-w-2xl">
                  The latest CSS features for beautiful, responsive designs without JavaScript.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-2 shadow-lg"
                  >
                    Back to Features
                  </Button>
                  <Button 
                    variant="outline" 
                    className="text-white border-white hover:bg-white/10"
                  >
                    View Docs
                  </Button>
                </div>
              </div>
              <div className="flex-1 mt-6 md:mt-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 overflow-hidden"
                >
                  <div className="bg-white/10 p-2 flex items-center">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    </div>
                    <span className="text-blue-100 text-xs ml-3">styles.css</span>
                  </div>
                  <div className="p-4">
                    <pre className="text-xs sm:text-sm text-blue-100 overflow-x-auto">
                      {`:root {
  --primary: #3b82f6;
  --spacing: 1rem;
}

.card {
  padding: var(--spacing);
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}`}
                    </pre>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 px-6 sm:px-12 bg-white/80 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center bg-blue-600 text-white px-4 py-1 rounded-full mb-4"
              >
                <Code2 className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">CORE FEATURES</span>
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Modern <span className="text-blue-600">CSS3 Capabilities</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Powerful styling features that bring your designs to life
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
                  >
                    <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                      {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">{item.title}</h3>
                    <p className="text-gray-600 text-sm text-center">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Code Examples Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                CSS3 <span className="text-blue-600">Code Examples</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                See modern CSS in action
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {examples.map((example, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="bg-gray-900 px-4 py-3 flex justify-between items-center">
                    <h3 className="text-white font-medium text-sm">{example.title}</h3>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  <pre className="p-4 text-sm bg-gray-50 overflow-x-auto">
                    <code className="text-gray-800 font-mono">
                      {example.code}
                    </code>
                  </pre>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl sm:text-3xl font-bold mb-4"
            >
              Ready to Master Modern CSS?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-blue-100 mb-6 text-lg"
            >
              Create beautiful, responsive designs with the power of CSS3.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Back to Features
              </Button>
              <Button 
                variant="outline" 
                className="text-white border-white hover:bg-white/10 px-8 py-3 font-medium shadow-lg hover:shadow-xl transition-all"
              >
                View Documentation
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CSS3Info;