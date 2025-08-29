import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  MousePointerClick,
  Zap,
  CheckCircle,
  LayoutTemplate,
  Code,
  Globe,
  Layers
} from "lucide-react";
import { motion } from "framer-motion";

const JQueryInfo = () => {
  const navigate = useNavigate();

  // Features data with proper icon elements
  const features = [
    {
      icon: MousePointerClick,
      title: "DOM Manipulation",
      description: "Select and modify elements with CSS-like syntax",
      highlight: "$('selector').action()"
    },
    {
    //   icon: LightningBolt,
      title: "AJAX Simplified",
      description: "Async requests with minimal code",
      highlight: "$.ajax() or $.get()"
    },
    {
      icon: LayoutTemplate,
      title: "Event Handling",
      description: "Unified cross-browser events",
      highlight: ".on() .click() .hover()"
    },
    {
      icon: Code,
      title: "Animations",
      description: "Built-in effects and transitions",
      highlight: ".animate() .fadeIn()"
    }
  ];

  const benefits = [
    {
      title: "Write Less, Do More",
      description: "Concise syntax for common tasks",
      icon: Zap
    },
    {
      title: "Cross-Browser",
      description: "Works everywhere consistently",
      icon: Globe
    },
    {
      title: "Plugin Ecosystem",
      description: "Thousands of extensions",
      icon: Layers
    }
  ];

  const codeExamples = [
    {
      title: "DOM Manipulation",
      code: `// Change all paragraphs
$('p').css('color', 'blue');

// Add click handler
$('#button').click(() => {
  alert('Clicked!');
});`
    },
    {
      title: "AJAX Request",
      code: `// Load data from server
$.get('data.json', (data) => {
  $('#result').html(data.content);
});`
    }
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 pt-20">
        {/* Compact Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-6 sm:px-12">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full mb-4">
                <MousePointerClick className="w-4 h-4" />
                <span className="text-sm font-medium">jQuery 3.6.0+</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                The <span className="text-yellow-300">Write Less, Do More</span> JavaScript Library
              </h1>
              
              <p className="text-blue-100 mb-6 max-w-2xl">
                jQuery simplifies HTML document traversal, event handling, animations, and Ajax.
              </p>
              
              <div className="flex gap-4">
                <Button 
                  onClick={() => navigate(-1)} 
                  className="bg-white text-blue-700 hover:bg-gray-100 px-5 py-2 font-medium shadow"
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
            </motion.div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center bg-blue-100 text-blue-700 px-4 py-1 rounded-full mb-4"
              >
                <Zap className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">KEY FEATURES</span>
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Why Developers <span className="text-blue-600">Love jQuery</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Simple solutions to common JavaScript challenges
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((item, index) => {
                const IconComponent = item.icon; // Get the icon component
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        {IconComponent && <IconComponent className="w-5 h-5 text-blue-600" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 mb-3">{item.description}</p>
                        <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-mono">
                          {item.highlight}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="py-16 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                jQuery <span className="text-blue-600">Code Examples</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                See how jQuery simplifies common tasks
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {codeExamples.map((example, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200"
                >
                  <div className="bg-gray-800 px-4 py-2 flex justify-between items-center">
                    <h3 className="text-white font-medium">{example.title}</h3>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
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

        {/* Benefits Section */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full inline-flex items-center mb-4">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">BENEFITS</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Modern Web Development <span className="text-blue-600">Made Easy</span>
                </h2>
                <p className="text-gray-600 mb-6">
                  jQuery remains relevant by solving real-world development challenges with elegant simplicity.
                </p>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => {
                    const BenefitIcon = benefit.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-start gap-4"
                      >
                        <div className="bg-blue-50 p-2 rounded-lg mt-1">
                          {BenefitIcon && <BenefitIcon className="w-4 h-4 text-blue-600" />}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{benefit.title}</h3>
                          <p className="text-gray-600 text-sm">{benefit.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
              
              <div className="md:w-1/2">
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-3">Quick Stats</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Website Usage</span>
                        <span className="text-sm font-bold text-blue-600">78%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Plugin Ecosystem</span>
                        <span className="text-sm font-bold text-blue-600">20k+</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Browser Support</span>
                        <span className="text-sm font-bold text-blue-600">95%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="py-16 px-6 sm:px-12 bg-blue-600 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Simplify Your JavaScript?</h2>
            <p className="text-blue-100 mb-6">
              jQuery helps you build interactive websites faster with less code.
            </p>
            <Button 
              onClick={() => navigate(-1)} 
              className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 font-medium shadow-lg"
            >
              Back to Features
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default JQueryInfo;