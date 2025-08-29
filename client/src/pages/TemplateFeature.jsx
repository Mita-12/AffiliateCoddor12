import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  Sliders,
  Mail,
  CalendarDays,
  PanelRightOpen,
  Layers,
  Star,
  Code,
  MousePointerClick,
  PaintBucket,
  ShieldCheck,
  Type
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const features = [
  { 
    name: "Page Builder", 
    icon: <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />, 
    id: "page-builder"
  },
  { 
    name: "Slider", 
    icon: <Sliders className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />,
    id: "slider" 
  },
  { 
    name: "Mailchimp", 
    icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />,
    id: "mailchimp" 
  },
  { 
    name: "Calendar", 
    icon: <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />,
    id: "calendar" 
  },
  { 
    name: "Carousel", 
    icon: <PanelRightOpen className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />,
    id: "carousel" 
  },
  { 
    name: "Bootstrap", 
    icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" />,
    id: "bootstrap" 
  },
  { 
    name: "Icons", 
    icon: <Star className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />,
    id: "icons" 
  },
  { 
    name: "HTML5", 
    icon: <Code className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />,
    id: "html5" 
  },
  { 
    name: "Jquery", 
    icon: <MousePointerClick className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />,
    id: "jquery" 
  },
  { 
    name: "CSS3", 
    icon: <PaintBucket className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700" />,
    id: "css3" 
  },
  { 
    name: "Validation", 
    icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-black" />,
    id: "validation" 
  },
  { 
    name: "Fonts", 
    icon: <Type className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />,
    id: "fonts" 
  },
];

const TemplateFeatures = () => {
  const navigate = useNavigate();
  
  const handleDetailsClick = (featureId) => {
    navigate(`/learnmore/${featureId}`);
  };

  return (
    <div className="px-3 py-6 sm:px-4 sm:py-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl sm:text-2xl font-bold text-gray-800 mb-1"
          >
            Template Features
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-xs sm:text-sm text-gray-500"
          >
            Built with modern technologies
          </motion.p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: idx * 0.03 }}
              whileHover={{ scale: 1.02 }}
              className="flex justify-center"
            >
              <Card className="w-full flex flex-col items-center p-3 sm:p-4 gap-2 bg-white hover:bg-gray-50 transition-all shadow-xs hover:shadow-sm rounded-lg border border-gray-200">
                <div className="bg-gray-100/50 p-2 rounded-full">
                  {feature.icon}
                </div>
                <CardContent className="p-0 text-center">
                  <p className="text-xs sm:text-sm font-medium text-gray-800 leading-tight">
                    {feature.name}
                  </p>
                </CardContent>
                <Button 
                  variant="ghost"
                  onClick={() => handleDetailsClick(feature.id)}
                  className="h-6 px-2 text-xs rounded-md cursor-pointer text-white bg-[#087096] hover:bg-green-500"
                  size="sm"
                >
                  Details
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateFeatures;