import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Sliders, 
  Image, 
  Smartphone, 
  Settings, 
  Code, 
  Zap,
  Move,
  ArrowRight,
  Circle,
  PlayCircle,
  Touchpad,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";

const SliderInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Move className="w-5 h-5 text-red-500" />,
      title: "Smooth Transitions",
      description: "Fade, slide, zoom and more"
    },
    {
      icon: <Touchpad className="w-5 h-5 text-red-500" />,
      title: "Touch Support",
      description: "Swipe gestures for mobile"
    },
    {
      icon: <PlayCircle className="w-5 h-5 text-red-500" />,
      title: "Autoplay",
      description: "Configurable slide timing"
    },
    {
      icon: <Circle className="w-5 h-5 text-red-500" />,
      title: "Lazy Loading",
      description: "Optimized performance"
    },
    {
      icon: <Sliders className="w-5 h-5 text-red-500" />,
      title: "Custom Controls",
      description: "Arrows, dots, thumbnails"
    },
    {
      icon: <Clock className="w-5 h-5 text-red-500" />,
      title: "Adaptive Timing",
      description: "Per-slide durations"
    }
  ];

  const steps = [
    {
      icon: <Image className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Add Images",
      description: "Upload or link your slides"
    },
    {
      icon: <Settings className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Configure",
      description: "Set transitions and timing"
    },
    {
      icon: <Code className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Implement",
      description: "Add to your page"
    }
  ];

  return (
    <>  
      <Navbar />
      {/* Added pt-24 (6rem) to account for fixed navbar height */}
      <div className="min-h-screen bg-white text-gray-800 pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-red-50 to-pink-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <Sliders className="w-5 h-5 text-red-600" />
                  <span className="text-sm font-medium">Slider Component</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Beautiful, Responsive <span className="text-red-600">Image Sliders</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Create stunning image carousels with smooth transitions, touch support, and customizable controls that work perfectly on all devices.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 shadow-lg"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-red-100 rounded-2xl opacity-50 blur-lg"></div>
                  <div className="relative bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gray-800 p-3 flex items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="relative h-64 bg-gradient-to-r from-red-100 to-pink-100 rounded-lg overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <Sliders className="w-12 h-12 text-red-400 mx-auto mb-2" />
                            <p className="text-gray-600">Slider Preview</p>
                          </div>
                        </div>
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div 
                              key={i} 
                              className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-red-500' : 'bg-gray-300'}`}
                            ></div>
                          ))}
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
                Powerful Slider <span className="text-red-600">Features</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to create engaging image carousels.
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
                    <div className="bg-red-50 p-2 rounded-lg">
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
                Simple <span className="text-red-600">3-Step</span> Setup
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get your slider up and running in minutes.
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
                    <div className="mt-4 text-red-600 font-medium flex items-center justify-center gap-1">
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
                    <Code className="w-5 h-5 text-red-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-red-600">Customization</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Full control over slider behavior with our comprehensive API and customization options.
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
                    <span className="text-gray-400 text-sm ml-4">slider-setup.js</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`// Initialize slider with options
$('.slider').slick({
  dots: true,
  infinite: true,
  speed: 500,
  fade: true,
  cssEase: 'linear',
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        dots: true
      }
    }
  ]
});

// Custom events
$('.slider').on('beforeChange', function(event, slick, currentSlide, nextSlide){
  console.log('Changing from', currentSlide, 'to', nextSlide);
});`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-red-600 to-pink-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-6"
            >
              Ready to Enhance Your Website?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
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

export default SliderInfo;