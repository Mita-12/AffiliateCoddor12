import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  PanelRightOpen,
  Image,
  Smartphone,
  Settings,
  Code,
  Zap,
  ArrowRight,
  Circle,
  PlayCircle,
  Touchpad,
  Clock,
  ArrowLeft,
  ArrowRightCircle,
  Grid
} from "lucide-react";
import { motion } from "framer-motion";

const CarouselInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <PanelRightOpen className="w-5 h-5 text-purple-500" />,
      title: "Multiple Layouts",
      description: "Horizontal, vertical, and grid carousels"
    },
    {
      icon: <Touchpad className="w-5 h-5 text-purple-500" />,
      title: "Touch Support",
      description: "Swipe gestures for mobile devices"
    },
    {
      icon: <PlayCircle className="w-5 h-5 text-purple-500" />,
      title: "Autoplay",
      description: "Configurable slide timing"
    },
    {
      icon: <Circle className="w-5 h-5 text-purple-500" />,
      title: "Lazy Loading",
      description: "Optimized performance"
    },
    {
      icon: <Grid className="w-5 h-5 text-purple-500" />,
      title: "Responsive",
      description: "Adapts to all screen sizes"
    },
    {
      icon: <Clock className="w-5 h-5 text-purple-500" />,
      title: "Adaptive Timing",
      description: "Per-slide durations"
    }
  ];

  const steps = [
    {
      icon: <Image className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Add Content",
      description: "Upload images or add custom content"
    },
    {
      icon: <Settings className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Configure",
      description: "Set transitions and behavior"
    },
    {
      icon: <Code className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Implement",
      description: "Add to your page"
    }
  ];

  const [activeSlide, setActiveSlide] = React.useState(0);
  const slides = [
    { color: "bg-blue-100", text: "Slide 1" },
    { color: "bg-green-100", text: "Slide 2" },
    { color: "bg-purple-100", text: "Slide 3" },
    { color: "bg-yellow-100", text: "Slide 4" }
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  React.useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16"> {/* Added mt-16 here */}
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
                  <PanelRightOpen className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium">Carousel Component</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Engaging <span className="text-purple-600">Content Carousels</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Showcase your content with beautiful, interactive carousels that work perfectly across all devices.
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
                    <div className="p-4">
                      <div className="relative h-64 overflow-hidden rounded-lg">
                        {/* Interactive Carousel Demo */}
                        <div className="relative h-full w-full">
                          {slides.map((slide, index) => (
                            <motion.div
                              key={index}
                              className={`absolute inset-0 flex items-center justify-center ${slide.color} rounded-lg`}
                              initial={{ opacity: 0 }}
                              animate={{ 
                                opacity: activeSlide === index ? 1 : 0,
                                x: activeSlide === index ? 0 : 
                                  (index > activeSlide ? '100%' : '-100%')
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <p className="text-2xl font-bold text-gray-800">{slide.text}</p>
                            </motion.div>
                          ))}
                        </div>
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                          {slides.map((_, index) => (
                            <button 
                              key={index}
                              onClick={() => setActiveSlide(index)}
                              className={`w-3 h-3 rounded-full ${activeSlide === index ? 'bg-purple-600' : 'bg-gray-300'}`}
                            />
                          ))}
                        </div>
                        <button 
                          onClick={prevSlide}
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow"
                        >
                          <ArrowLeft className="w-5 h-5 text-purple-600" />
                        </button>
                        <button 
                          onClick={nextSlide}
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow"
                        >
                          <ArrowRightCircle className="w-5 h-5 text-purple-600" />
                        </button>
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
                Powerful Carousel <span className="text-purple-600">Features</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Create stunning content displays with these advanced capabilities.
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
                Simple <span className="text-purple-600">3-Step</span> Setup
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get your carousel up and running in minutes.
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
                    <div className="mt-4 text-purple-600 font-medium flex items-center justify-center gap-1">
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
                    <Code className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-purple-600">Customization</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Full control over carousel behavior with our comprehensive API and customization options.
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
                    <span className="text-gray-400 text-sm ml-4">carousel-setup.js</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`// Initialize carousel with options
const carousel = new Carousel('.carousel-container', {
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        arrows: false,
        dots: true
      }
    }
  ]
});

// Custom event handlers
carousel.on('beforeChange', (currentIndex, nextIndex) => {
  console.log('Changing from slide', currentIndex, 'to', nextIndex);
});

// API methods
document.getElementById('next-btn').addEventListener('click', () => {
  carousel.next();
});`}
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
              Ready to Showcase Your Content?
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

export default CarouselInfo;